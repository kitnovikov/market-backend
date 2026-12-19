export type UserRole = 'admin' | 'customer';

export interface IUserProps {
	id: string;
	email: string;
	firstName: string;
	lastName: string;
	password: string;
	role: UserRole;
	createdAt: Date;
	updatedAt: Date;
}
