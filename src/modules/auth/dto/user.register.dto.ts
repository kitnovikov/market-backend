export default class UserRegisterDto {
    private readonly firstName: string;
    private readonly lastName: string;
    private readonly email: string;
    private readonly password: string;

    constructor(firstName: string, lastName: string, email: string, password: string) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
        this.password = password
    }
}