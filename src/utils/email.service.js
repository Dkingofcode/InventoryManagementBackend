const nodemailer = require('nodemailer');
const handlebars = require('handlebars');
const fs = require('fs').promises;
const path = require('path');
const logger = require('./logger');

class EmailService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: parseInt(process.env.EMAIL_PORT),
      secure: process.env.EMAIL_SECURE === 'true',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    });
  }

  // Load and compile email template
  async loadTemplate(templateName, data) {
    try {
      const templatePath = path.join(
        __dirname,
        '../templates/emails',
        `${templateName}.hbs`
      );
      const templateContent = await fs.readFile(templatePath, 'utf-8');
      const template = handlebars.compile(templateContent);
      return template(data);
    } catch (error) {
      logger.error('Template loading error:', error);
      throw error;
    }
  }

  // Send email
  async sendEmail({ to, subject, html, text }) {
    try {
      const mailOptions = {
        from: `${process.env.EMAIL_FROM_NAME} <${process.env.EMAIL_FROM}>`,
        to,
        subject,
        html,
        text: text || html.replace(/<[^>]*>/g, ''), // Strip HTML for text version
      };

      const info = await this.transporter.sendMail(mailOptions);
      logger.info(`Email sent to ${to}: ${info.messageId}`);
      return info;
    } catch (error) {
      logger.error('Email sending error:', error);
      throw error;
    }
  }

  // Send verification email
  async sendVerificationEmail(email, firstName, token) {
    const verificationUrl = `${process.env.CLIENT_URL}/verify-email?token=${token}`;

    const html = await this.loadTemplate('verification', {
      firstName,
      verificationUrl,
      appName: process.env.APP_NAME,
    });

    return this.sendEmail({
      to: email,
      subject: 'Verify Your Email Address',
      html,
    });
  }

  // Send password reset email
  async sendPasswordResetEmail(email, firstName, token) {
    const resetUrl = `${process.env.CLIENT_URL}/reset-password?token=${token}`;

    const html = await this.loadTemplate('password-reset', {
      firstName,
      resetUrl,
      appName: process.env.APP_NAME,
    });

    return this.sendEmail({
      to: email,
      subject: 'Reset Your Password',
      html,
    });
  }

  // Send order confirmation email
  async sendOrderConfirmation(email, order) {
    const html = await this.loadTemplate('order-confirmation', {
      orderNumber: order.orderNumber,
      total: order.total,
      items: order.items,
      shippingAddress: order.shippingAddress,
      orderUrl: `${process.env.CLIENT_URL}/orders/${order._id}`,
      appName: process.env.APP_NAME,
    });

    return this.sendEmail({
      to: email,
      subject: `Order Confirmation - ${order.orderNumber}`,
      html,
    });
  }

  // Send order status update email
  async sendOrderStatusUpdate(email, order) {
    const html = await this.loadTemplate('order-status', {
      orderNumber: order.orderNumber,
      status: order.status,
      trackingNumber: order.trackingNumber,
      orderUrl: `${process.env.CLIENT_URL}/orders/${order._id}`,
      appName: process.env.APP_NAME,
    });

    return this.sendEmail({
      to: email,
      subject: `Order Update - ${order.orderNumber}`,
      html,
    });
  }

  // Send order cancellation email
  async sendOrderCancellation(email, order) {
    const html = await this.loadTemplate('order-cancellation', {
      orderNumber: order.orderNumber,
      reason: order.cancellationReason,
      refundAmount: order.total,
      appName: process.env.APP_NAME,
    });

    return this.sendEmail({
      to: email,
      subject: `Order Cancelled - ${order.orderNumber}`,
      html,
    });
  }

  // Send welcome email
  async sendWelcomeEmail(email, firstName) {
    const html = await this.loadTemplate('welcome', {
      firstName,
      loginUrl: `${process.env.CLIENT_URL}/login`,
      appName: process.env.APP_NAME,
    });

    return this.sendEmail({
      to: email,
      subject: `Welcome to ${process.env.APP_NAME}!`,
      html,
    });
  }

  // Send low stock alert (for admin)
  async sendLowStockAlert(adminEmail, product) {
    const html = await this.loadTemplate('low-stock-alert', {
      productName: product.name,
      sku: product.sku,
      currentStock: product.stock.quantity,
      threshold: product.stock.lowStockThreshold,
      productUrl: `${process.env.ADMIN_URL}/products/${product._id}`,
      appName: process.env.APP_NAME,
    });

    return this.sendEmail({
      to: adminEmail,
      subject: `Low Stock Alert - ${product.name}`,
      html,
    });
  }

  // Send newsletter
  async sendNewsletter(emails, subject, content) {
    const html = await this.loadTemplate('newsletter', {
      content,
      appName: process.env.APP_NAME,
      unsubscribeUrl: `${process.env.CLIENT_URL}/unsubscribe`,
    });

    const promises = emails.map(email =>
      this.sendEmail({
        to: email,
        subject,
        html,
      })
    );

    return Promise.allSettled(promises);
  }
}

module.exports = new EmailService();