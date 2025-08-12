# TriX Backend API

## Setup
1. Clone repo
2. Run `npm install`
3. Create `.env` file with required variables
4. Start server: `npm start`

## API Endpoints
- POST `/purchase` → Buy GT with USDT
- POST `/match/start` → Start match staking
- POST `/match/result` → Submit match winner

## Blockchain
- Interacts with `TokenStore.sol` and `PlayGame.sol`
- Web3.js used for Ethereum testnet transactions

