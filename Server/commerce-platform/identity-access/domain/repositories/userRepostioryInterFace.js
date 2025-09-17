// # RMIT University Vietnam
// # Course: COSC2769 - Full Stack Development
// # Semester: 2025B
// # Assessment: Assignment 02
// # Author: 
// # ID: 

/* eslint-disable no-unused-vars */
// domain/repositories/userRepositoryInterface.js
export class UserRepositoryInterface {
    async findById(_id) {
        throw new Error('Method must be implemented');
    }
    async findByUsername(_username) {
        throw new Error('Method must be implemented');
    }
    async findByEmail(_email) {
        throw new Error('Method must be implemented');
    }
    async create(_userData) {
        throw new Error('Method must be implemented');
    }

    async update(_id, _userData) {
        throw new Error('Method must be implemented');
    }

    async delete(_id) {
        throw new Error('Method must be implemented');
    }
}