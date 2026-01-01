import { Args, Mutation, Resolver } from '@nestjs/graphql';
import { AuthService } from './auth.service';
import { User } from 'src/user/user.type';
import { AuthInput } from './dto/auth.input';

@Resolver()
export class AuthResolver {
    constructor(private readonly authService: AuthService) { }

    @Mutation(() => User)
    signup(@Args('input') input: AuthInput) {
        return this.authService.signup(input.email, input.password);
    }

    @Mutation(() => String)
    login(@Args('input') input: AuthInput) {
        return this.authService.login(input.email, input.password);
    }

}
