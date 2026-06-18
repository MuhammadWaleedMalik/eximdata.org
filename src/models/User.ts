import mongoose, { Document, Model, Schema } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  fullName?: string;
  description?: string;
  experience?: string;
  age?: number;
  role: 'user' | 'admin';
  package: 'none' | 'basic' | 'standard' | 'premium';
  packageStatus: 'active' | 'seized';
  comparePassword(password: string): Promise<boolean>;
}

const UserSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String },
    fullName: { type: String },
    description: { type: String },
    experience: { type: String },
    age: { type: Number },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    package: { type: String, enum: ['none', 'basic', 'standard', 'premium'], default: 'none' },
    packageStatus: { type: String, enum: ['active', 'seized'], default: 'active' },
  },
  { timestamps: true }
);

UserSchema.pre<IUser>('save', async function () {
  if (!this.isModified('password')) {
    return;
  }
  if (this.password) {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
  }
});

UserSchema.methods.comparePassword = async function (password: string): Promise<boolean> {
  if (!this.password) return false;
  return await bcrypt.compare(password, this.password);
};

const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);

export default User;
