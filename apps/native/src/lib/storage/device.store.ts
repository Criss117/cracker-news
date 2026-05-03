import AsyncStorage from "@react-native-async-storage/async-storage";

export async function getDeviceId() {
  const savedId = await AsyncStorage.getItem("device_id");

  if (savedId) return savedId;

  const cachedId = Math.random().toString(36).slice(2);

  await AsyncStorage.setItem("device_id", cachedId);

  return cachedId;
}

export class DeviceStore {
  private static _instance: DeviceStore | null = null;

  private readonly _id: string;

  private constructor(id: string) {
    this._id = id;
  }

  public static async init() {
    if (this._instance) return;

    const id = await getDeviceId();
    this._instance = new DeviceStore(id);
  }

  public static async instance() {
    if (!this._instance) {
      const id = await getDeviceId();
      this._instance = new DeviceStore(id);
    }

    return this._instance;
  }

  public static async getId() {
    return (await this.instance())._id;
  }
}
