export const typeDefs = `
type User{
    id: ID!
    name:String!
    email:String
    posts:[Post!]!
}

type Post{
    id: ID!
    title:String!
    content:String!
    author:User!
    comments:[Comment!]!
}

type Comment{
id: ID!
text:String!
post:Post!
author:User!
}
type Query{
    getAllUsers:[User!]!
    getAllPosts:[Post!]!
    getAllComments:[Comment!]!

    getUserById(id:ID!):User
    getPostById(id:ID!):Post
    getCommentById(id:ID!):Comment

    getPostsByUserId(userId:ID!):[Post!]!
}

    type Mutation {
 
  addUser(name: String!, email: String!): User!


  addPost(title: String!, content: String!, userId: ID!): Post!
  updateUser(id: ID!, name: String, email: String): User

  deletePost(id: ID!): Post
}
    `
