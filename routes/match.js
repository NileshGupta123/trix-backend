import express from 'express';
import { playGame, web3, account } from '../utils/web3.js';
import { verifyToken } from '../utils/auth.js';

const router = express.Router();

router.post('/start', verifyToken, async (req, res) => {
  const { matchId, playerStake } = req.body;
  try {
    const tx = playGame.methods.startMatch(matchId, playerStake); // Adjust to actual function
    const gas = await tx.estimateGas({ from: account.address });
    const data = tx.encodeABI();
    const txData = { from: account.address, to: playGame.options.address, gas, data };

    const receipt = await web3.eth.sendTransaction(txData);
    res.json({ success: true, receipt });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/result', verifyToken, async (req, res) => {
  const { matchId, winnerAddress } = req.body;
  try {
    const tx = playGame.methods.submitResult(matchId, winnerAddress); // Adjust to actual function
    const gas = await tx.estimateGas({ from: account.address });
    const data = tx.encodeABI();
    const txData = { from: account.address, to: playGame.options.address, gas, data };

    const receipt = await web3.eth.sendTransaction(txData);
    res.json({ success: true, receipt });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
