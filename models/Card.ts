import mongoose, { Schema, model, models } from 'mongoose';

export interface ICard {
  _id: string;
  cardId: string;
  cardType: 'birthday' | 'valentine' | 'proposal' | 'marriage' | 'anniversary' | 'graduation';
  recipientName: string;
  customMessage?: string;
  senderEmail?: string;
  senderName?: string;
  createdAt: Date;
  viewCount: number;
  responses: IResponse[];
}

export interface IResponse {
  _id: string;
  answer: 'yes' | 'no' | 'viewed';
  timestamp: Date;
  ipAddress?: string;
}

const ResponseSchema = new Schema<IResponse>({
  answer: {
    type: String,
    enum: ['yes', 'no', 'viewed'],
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
  ipAddress: String,
});

const CardSchema = new Schema<ICard>({
  cardId: {
    type: String,
    required: true,
    unique: true,
    index: true,
  },
  cardType: {
    type: String,
    enum: ['birthday', 'valentine', 'proposal', 'marriage', 'anniversary', 'graduation'],
    required: true,
  },
  recipientName: {
    type: String,
    required: true,
  },
  customMessage: {
    type: String,
    maxlength: 500,
  },
  senderEmail: {
    type: String,
    lowercase: true,
    trim: true,
  },
  senderName: {
    type: String,
    trim: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  viewCount: {
    type: Number,
    default: 0,
  },
  responses: [ResponseSchema],
});

const Card = models.Card || model<ICard>('Card', CardSchema);

export default Card;
