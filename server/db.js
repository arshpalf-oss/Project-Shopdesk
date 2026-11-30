import mongoose from 'mongoose';
import Business from './models/Business.js';
import User from './models/User.js';
import Session from './models/Session.js';
import Category from './models/Category.js';
import Product from './models/Product.js';
import Invoice from './models/Invoice.js';
import InvoiceItem from './models/InvoiceItem.js';
import Payment from './models/Payment.js';
import Customer from './models/Customer.js';
import Supplier from './models/Supplier.js';
import Purchase from './models/Purchase.js';
import PurchaseItem from './models/PurchaseItem.js';
import Expense from './models/Expense.js';
import StockMovement from './models/StockMovement.js';
import Counter from './models/Counter.js';

let cachedConn = null;

export async function connectMongo() {
  if (cachedConn && cachedConn.readyState === 1) return cachedConn;
  
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/shopdesk';
  const maxPool = parseInt(process.env.MONGODB_MAX_POOL || '5', 10);
  
  const conn = await mongoose.connect(uri, {
    maxPoolSize: maxPool,
    serverSelectionTimeoutMS: 5000
  });
  
  cachedConn = conn;
  return conn;
}

// Models export (will be defined in separate files)
export { Business, User, Session, Category, Product, Invoice, InvoiceItem, Payment, Customer, Supplier, Purchase, PurchaseItem, Expense, StockMovement, Counter };
