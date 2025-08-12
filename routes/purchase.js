import express from 'express';
import { tokenStore, web3, account } from '../utils/web3.js';
import Player from '../models/player.js';
import { verifyToken } from '../utils/auth.js';

const router = express.Router();

router.post('/', verifyToken, async (req, res) => {
  const { walletAddress, usdtAmount, name } = req.body;
  try {
    const tx = tokenStore.methods.buyGT(usdtAmount, walletAddress); // Adjust to actual function
    const gas = await tx.estimateGas({ from: account.address });
    const data = tx.encodeABI();
    const txData = { from: account.address, to: tokenStore.options.address, gas, data };

    const receipt = await web3.eth.sendTransaction(txData);

    let player = await Player.findOne({ walletAddress });
    if (!player) {
      player = new Player({ name, walletAddress, gtBalance: usdtAmount });
    } else {
      player.gtBalance += usdtAmount;
    }
    await player.save();

    res.json({ success: true, receipt });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
