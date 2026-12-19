import {IUserProps, UserRole} from './user.entity.interface.ts';

export default class UserEntity {
	private readonly props: IUserProps;

	constructor(props: IUserProps) {
		this.props = props;
	}

	get id(): string {
		return this.props.id;
	}

	get email(): string {
		return this.props.email;
	}

	get firstName(): string {
		return this.props.firstName;
	}

	get lastName(): string {
		return this.props.lastName;
	}

	get password(): string {
		return this.props.password;
	}

	get role(): UserRole {
		return this.props.role;
	}

	get createdAt(): Date {
		return this.props.createdAt;
	}

	get updatedAt(): Date {
		return this.props.updatedAt;
	}
}
