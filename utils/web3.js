import Web3 from 'web3';
import { config } from '../config.js';

// You will replace these with actual ABI JSONs in test
import tokenStoreABI from '../abis/TokenStore.json' assert { type: 'json' };
import playGameABI from '../abis/PlayGame.json' assert { type: 'json' };

const web3 = new Web3(new Web3.providers.HttpProvider(config.infuraURL));
const account = web3.eth.accounts.privateKeyToAccount(config.privateKey);
web3.eth.accounts.wallet.add(account);

export const tokenStore = new web3.eth.Contract(tokenStoreABI, config.tokenStoreAddress);
export const playGame = new web3.eth.Contract(playGameABI, config.playGameAddress);
export { web3, account };
