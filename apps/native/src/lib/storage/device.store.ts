// lib/DeviceStore.ts
import AsyncStorage from "@react-native-async-storage/async-storage";

import * as Device from "expo-device";

type DeviceInfo = {
  id: string;
  model: string | null;
  os: string;
  osVersion: string | null;
  appVersion: string;
};

type DeviceStoreListener = (info: DeviceInfo) => void;

async function getDeviceId(): Promise<string> {
  const saved = await AsyncStorage.getItem("device_id");
  if (saved) return saved;
  const id = Math.random().toString(36).slice(2);
  await AsyncStorage.setItem("device_id", id);
  return id;
}

export class DeviceStore {
  private static _initPromise: Promise<void> | null = null;
  private static _instance: DeviceStore | null = null;
  private static _listeners: Set<DeviceStoreListener> = new Set();

  private _info: DeviceInfo;

  private constructor(info: DeviceInfo) {
    this._info = info;
  }

  // ---- Init ----

  public static init(): Promise<void> {
    if (!this._initPromise) {
      this._initPromise = this._load().then((instance) => {
        this._instance = instance;
      });
    }
    return this._initPromise;
  }

  private static async _load(): Promise<DeviceStore> {
    const id = await getDeviceId();
    const info: DeviceInfo = {
      id,
      model: Device.modelName,
      os: Device.osName ?? "unknown",
      osVersion: Device.osVersion,
      appVersion: "0.0.0",
    };
    return new DeviceStore(info);
  }

  public static async instance(): Promise<DeviceStore> {
    await this.init();
    return this._instance!;
  }

  // ---- Getters ----

  public static async getId(): Promise<string> {
    return (await this.instance())._info.id;
  }

  public static async getInfo(): Promise<DeviceInfo> {
    return (await this.instance())._info;
  }

  // ---- Observer ----

  public static subscribe(listener: DeviceStoreListener): () => void {
    this._listeners.add(listener);
    // Emitir estado actual si ya está listo
    if (this._instance) {
      listener(this._instance._info);
    }
    return () => this._listeners.delete(listener);
  }

  private static _notify(): void {
    if (!this._instance) return;
    const info = this._instance._info;
    this._listeners.forEach((l) => l(info));
  }

  // ---- Actualizar datos (dispara observer) ----

  public static async updateInfo(
    partial: Partial<Omit<DeviceInfo, "id">>,
  ): Promise<void> {
    const store = await this.instance();
    store._info = { ...store._info, ...partial };
    this._notify();
  }
}
