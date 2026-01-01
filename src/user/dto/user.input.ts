import { InputType, Field } from "@nestjs/graphql";
import { IsEmail, Length, IsOptional } from "class-validator";

@InputType()
export class CreateUserInput {
    @Field()
    @IsEmail()
    email: string;

    @Field({ nullable: true })
    @IsOptional()
    @Length(2, 50)
    name?: string;
}