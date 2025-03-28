interface IUser {
    id?: number; 
    fullname: string;
    username: string;
    email: string;
    phone_number: string;
    date_of_birth: string; 
    password: string;
  }
  
  class UserModel {
    id?: number;
    fullname: string;
    username: string;
    email: string;
    phone_number: string;
    date_of_birth: string;
    password: string;
  
    constructor(user: IUser) {
      this.id = user.id;
      this.fullname = user.fullname;
      this.username = user.username;
      this.email = user.email;
      this.phone_number = user.phone_number;
      this.date_of_birth = user.date_of_birth;
      this.password = user.password;
    }
  }
  
  export default UserModel;
  