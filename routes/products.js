const express = require('express');
const router = express.Router();
const Price = require('../models/price');
const { getProductFromExternalAPI } = require('../services/externalProductService');

/**
 * @swagger
 * /products/{id}:
 *   get:
 *     summary: Get product info by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Numeric ID of the product
 *     responses:
 *       200:
 *         description: Product found
 *       404:
 *         description: Price not found
 */
router.get('/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  try {
    const externalProduct = await getProductFromExternalAPI(id);
    const priceDoc = await Price.findOne({ productId: id });

    if (!priceDoc) return res.status(404).json({ error: 'Price not found' });

    const response = {
      id: id,
      title: externalProduct.title,
      current_price: {
        value: priceDoc.value,
        currency_code: priceDoc.currency_code
      }
    };

    res.json(response);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch product info' });
  }
});

/**
 * @swagger
 * /products/{id}:
 *   put:
 *     summary: Update product price by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               current_price:
 *                 type: object
 *                 properties:
 *                   value:
 *                     type: number
 *                   currency_code:
 *                     type: string
 *     responses:
 *       200:
 *         description: Price updated successfully
 *       500:
 *         description: Failed to update price
 */
router.put('/:id', async (req, res) => {
  const id = parseInt(req.params.id);
  const { current_price } = req.body;

  try {
    let priceDoc = await Price.findOne({ productId: id });

    if (!priceDoc) {
      priceDoc = new Price({
        productId: id,
        value: current_price.value,
        currency_code: current_price.currency_code
      });
    } else {
      priceDoc.value = current_price.value;
      priceDoc.currency_code = current_price.currency_code;
    }

    await priceDoc.save();
    res.json({ message: 'Price updated successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update price' });
  }
});

module.exports = router;
