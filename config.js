import dotenv from 'dotenv';
dotenv.config();

export const config = {
  port: process.env.PORT,
  mongoURI: process.env.MONGO_URI,
  jwtSecret: process.env.JWT_SECRET,
  infuraURL: process.env.INFURA_URL,
  tokenStoreAddress: process.env.TOKENSTORE_ADDRESS,
  playGameAddress: process.env.PLAYGAME_ADDRESS,
  privateKey: process.env.PRIVATE_KEY
};
