import { extractAxiosErrorMessage } from '../pages/utils/error';
import axios from './axiosInstance';

export async function getMyGroups() {
    try {
        const res = await axios.get('/group/my-groups');
        return res.data;
    } catch (err) {
        throw new Error(extractAxiosErrorMessage(err));
    }
}
