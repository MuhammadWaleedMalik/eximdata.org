import mongoose, { Document, Model, Schema } from 'mongoose';

export interface ISettings extends Document {
  contactEmail: string;
  contactPhone: string;
  address: string;
}

const SettingsSchema: Schema = new Schema({
  contactEmail: { type: String, default: 'info@eximdata.com' },
  contactPhone: { type: String, default: '+1 234 567 8900' },
  address: { type: String, default: '123 Exim St, Data City' },
});

const Settings: Model<ISettings> = mongoose.models.Settings || mongoose.model<ISettings>('Settings', SettingsSchema);

export default Settings;
