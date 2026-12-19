import {IsEmail, IsNotEmpty, IsString, IsStrongPassword, MaxLength} from "class-validator";

export default class UserRegisterDto {
    @IsString()
    @IsNotEmpty()
    public readonly firstName!: string;

    @IsString()
    @IsNotEmpty()
    public readonly lastName!: string;

    @IsEmail()
    @IsNotEmpty()
    public readonly email: string;

    @IsStrongPassword({
        minLength: 8,
        minLowercase: 1,
        minNumbers: 1,
        minSymbols: 1,
        minUppercase: 1
    })
    @MaxLength(30)
    @IsNotEmpty()
    public readonly password: string;

    constructor(firstName: string, lastName: string, email: string, password: string) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
        this.password = password
    }
}