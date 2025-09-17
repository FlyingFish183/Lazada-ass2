// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

export class User {
    constructor({
                    userID,
                    username,
                    password,
                    fullname,
                    dateOfBirth,
                    image,
                    email,
                    address,
                    phone,
                    role,
                    isActive = true,

                }) {
        if (new.target === User) {
            throw new Error('Cannot instantiate abstract User class');
        }

        this.userID = userID;
        this.username = username;
        this.password = password;
        this.fullname = fullname;
        this.dateOfBirth = dateOfBirth;
        this.image = image;
        this.email = email;
        this.address = address;
        this.phone = phone;
        this.role = role;
        this.isActive = isActive;

    }
}