import { functions, httpsCallable } from './firebase';
import type { IdentifyPestOutput } from '@/ai/types';

type SavePestData = IdentifyPestOutput & { farmId: string };

const _savePestIdentification = httpsCallable<SavePestData, { success: boolean }>(functions, 'savePestIdentification');

export const savePestIdentification = async (data: SavePestData) => {
    return _savePestIdentification(data);
};
