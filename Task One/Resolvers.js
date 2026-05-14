import {users, posts, comments} from './data.js';
export const resolvers = {
    Query: {
        getAllUsers: () => users,
        getAllPosts: () => posts,
        getAllComments: () => comments,
        getUserById: (parent, args) => users.find(user => user.id === args.id),
        getPostById: (parent, args) => posts.find(post => post.id === args.id),
        getCommentById: (parent, args) => comments.find(comment => comment.id === args.id),
        getPostsByUserId: (parent, args) => posts.filter(post => post.userId === args.userId)
    },
    Post: {
        author: (parent) => users.find(user => user.id === parent.userId),
       comments: (parent) => {
      if (!parent || !parent.id) return [];
      return comments.filter(c => c.postId === parent.id);
    }
    },
    User: {
        posts: (parent) => posts.filter(post => post.userId === parent.id)
    },
    Comment: {
        post: (parent) => posts.find(post => post.id === parent.postId),
        author: (parent) => users.find(user => user.id === parent.userId)
    },
    Mutation: {
    addUser: (parent, args) => {
      const newUser = {
        id: String(users.length + 1), 
        name: args.name,
        email: args.email
      };
      users.push(newUser);
      return newUser;
    },

    addPost: (parent, args) => {
      const newPost = {
        id: String(posts.length + 1),
        title: args.title,
        content: args.content,
        userId: args.userId 
      };
      posts.push(newPost);
      return newPost;
    },

    deletePost: (parent, args) => {
      const postIndex = posts.findIndex(p => p.id === args.id);
      if (postIndex === -1) return null;
      const deleted = posts.splice(postIndex, 1);
      return deleted[0];
    },
    updateUser: (_, { id, name, email }) => {
    const user = users.find(u => u.id === id);
    
    if (!user) return null;

    if (name) user.name = name;
    if (email) user.email = email;

    return user;
  }
  },
};