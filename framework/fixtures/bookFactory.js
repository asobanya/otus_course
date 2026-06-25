export const bookFactory = {
    generateBook(userId, isbn) {
        return {
            userId: userId,
            collectionOfIsbns: [
                {
                    isbn: isbn
                }
            ]
        };
    }
};