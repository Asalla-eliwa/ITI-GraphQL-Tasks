export const users = [
    { id: "1", name: "Asalla", email: "asalla@example.com" },
    { id: "2", name: "Ahmed", email: "ahmed@example.com" },
    { id: "3", name: "Sara", email: "sara@example.com" }
]

export const posts = [
    { id: "1", title: "GraphQL Introduction", content: "This is an introduction to GraphQL.", userId: "1" },
    { id: "2", title: "GraphQL vs REST", content: "Comparing GraphQL and REST APIs.", userId: "2" },
    { id: "3", title: "Advanced GraphQL", content: "Deep dive into GraphQL features.", userId: "1" }
]

export const comments = [
    { id: "1", text: "Great post!", postId: "1", userId: "2" },
    { id: "2", text: "Very informative.", postId: "1", userId: "3" },
    { id: "3", text: "I prefer REST.", postId: "2", userId: "1" }
]