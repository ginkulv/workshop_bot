#!/usr/bin/env python3

from telegram import Update
from telegram.ext import ApplicationBuilder, CommandHandler, ContextTypes, MessageHandler
import logging
import os

logging.basicConfig(
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    level=logging.INFO
)

app = ApplicationBuilder().token(os.getenv("BOT_TOKEN")).build()

async def hello(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    #logging.info("User: %s %s, Chat id: %s, Message: %s", update.effective_user.first_name, update.effective_user.last_name, update.effective_chat.id, update.message.text)
    await update.message.reply_text(f'Hello {update.effective_user.first_name}')

async def handle_message(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    logging.info("User: %s %s, Chat id: %s, Message: %s", update.effective_user.first_name, update.effective_user.last_name, update.effective_chat.id, update.message.text)
    await update.message.reply_text(f'Not really doing anything ¯\_(ツ)_/¯ {update.effective_chat}')
    await update.message.forward(-5014700332)


app.add_handler(CommandHandler("hello", hello))
app.add_handler(MessageHandler(None, handle_message))



app.run_polling()

