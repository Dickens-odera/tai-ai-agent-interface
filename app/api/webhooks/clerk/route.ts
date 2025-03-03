import { NextRequest, NextResponse  } from "next/server";
import { headers } from "next/headers";
import { Webhook } from "svix";
import { WebhookEvent } from "@clerk/nextjs/server";
import { IUser } from "@/lib/shared/interfaces";
import { createUser, getUserByClerkId, softDeleteUser, updateUser } from "@/actions/auth";
import { clerkClient } from '@clerk/nextjs/server'
import { deleteApiKeysByUserId } from "@/actions/apiKeys";

export async function POST(request: NextRequest){
    const CLERK_WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET;

    if(!CLERK_WEBHOOK_SECRET){
        throw new Error("Clerk webhook secret missing");
    }

    //get headers
    const headerPayload = headers();
    const svix_id = (await headerPayload).get("svix-id");
    const svix_timestamp = (await headerPayload).get("svix-timestamp");
    const svix_signature = (await headerPayload).get("svix-signature");

    if (!svix_id || !svix_timestamp || !svix_signature) {
        return new Response("Error occured -- no svix headers", {
          status: 400,
        });
    }

    //get body
    const payload = await request.json();
    const body = JSON.stringify(payload);

    // create new svix instance with webhook key
    const webhook = new Webhook(CLERK_WEBHOOK_SECRET);

    let event: WebhookEvent;

    //verify payload with headers
    try{
        event = webhook.verify(body, {
            "svix-id": svix_id,
            "svix-timestamp": svix_timestamp,
            "svix-signature": svix_signature
        }) as WebhookEvent
    }catch(error){
        return new NextResponse("Webhook error", { status: 400 })
    }

    //get the event id and type
    const eventType = event.type;

    //if it is a new user creation
    if(eventType == "user.created"){
        //get the user data
        const {id, email_addresses, image_url, first_name, last_name, username, created_at, updated_at } = event.data;

        const user: IUser = {
            clerkId: id,
            email: email_addresses[0].email_address,
            username: username!,
            firstName: first_name!,
            lastName: last_name!,
            photoUrl: image_url,
            createdAt: new Date(created_at),
            deletedAt: null,
            updatedAt: new Date(updated_at)
        };

        const newUser = await createUser(user);

        if(!newUser){
            return NextResponse.json({
                message: "Error inserting user",
                success: false,
                user: null
            })
        }

        const client = await clerkClient()

        await client.users.updateUserMetadata(id, {
            publicMetadata: {
              userId: newUser.id
            },
          })

        return NextResponse.json({
            message: "User created successfully",
            success: true,
            user: newUser
        })
    }

    if(eventType === 'user.updated'){
        const {id, email_addresses, image_url, first_name, last_name, username, created_at, updated_at } = event.data;

        const existingUser = await getUserByClerkId(id);

        if(existingUser == null){
            const user: IUser = {
                clerkId: id,
                email: email_addresses[0].email_address,
                username: username!,
                firstName: first_name!,
                lastName: last_name!,
                photoUrl: image_url,
                createdAt: new Date(created_at),
                deletedAt: null,
                updatedAt: new Date(updated_at)
            };
    
            const newUser = await createUser(user);

            return NextResponse.json({
                message: "User created successfully",
                success: true,
                user: newUser
            })
        }

        await updateUser(id!);
        
        return NextResponse.json({
            message: "Ok",
            success: true,
            data: null 
        })
    }

    if(eventType === 'user.deleted'){
        const {id } = event.data;
        const user = await getUserByClerkId(id as string);
        
        if(user != null){
            await deleteApiKeysByUserId({ userId: id as string});
            await softDeleteUser(id as string);

            return NextResponse.json({
                message: "Ok",
                success: true,
                data: null
            })
        }
    }

    return NextResponse.json({
        message: "ok",
        success: true,
        data: null
    });
}