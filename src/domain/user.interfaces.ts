import {UserData} from "../models/userModel";

export interface UserRepositories {
    createUser:<T extends UserData> (data: T) => Promise<UserData>;
    findUser: (username: string) => Promise<UserData | null>;
    searchUser: (username: string) => Promise<UserData[]>;
}

export interface UserUsecase {
    registerUser: <T extends UserData>(data: T) => Promise<UserData>;
    loginUser: (username: string, password: string) => Promise<{ token: string }>;
    searchUser: (username: string) => Promise<UserData[]>;
}