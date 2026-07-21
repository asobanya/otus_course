export const bookFactory = {
  generateBook(userId: string, isbn: string) {
    return {
      userId: userId,
      collectionOfIsbns: [
        {
          isbn: isbn,
        },
      ],
    };
  },
};
