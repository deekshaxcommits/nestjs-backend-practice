import { User } from "./user.type";
import { UserService } from "./user.service";
import { Args, Mutation, Query, Resolver } from "@nestjs/graphql";
import { CreateUserInput } from "./dto/user.input";

@Resolver(() => User)
export class UserResolver {
    constructor(private userService: UserService) { }

    @Query(() => [User])
    users() {
        return this.userService.getUsers();
    }

    @Mutation(() => User)
    createUser(@Args('input') input: CreateUserInput
    ) {
        return this.userService.createUser(input.email, input.name ?? undefined);
    }
}

