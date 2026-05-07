import { extractAxiosErrorMessage } from '../pages/utils/error';
import axios from './axiosInstance';

export async function getMyGroups() {
    try {
        const res = await axios.get('/group/my-groups');
        return res.data;
    } catch (err) {
        throw new Error(extractAxiosErrorMessage(err));
    }
};

export async function createGroup(data: {
  name: string;
  maxUsers: number;
  allow18Plus: boolean;
  filters?: unknown;
}) {
    try {
        const res = await axios.post('/group/create', data);
        return res.data
    } catch (err) {
        throw new Error(extractAxiosErrorMessage(err));
    }
};

export async function joinGroup(joinCode: string) {
    try {
        const res = await axios.post('/group/join', { joinCode });
        return res.data
    } catch (err) {
        throw new Error(extractAxiosErrorMessage(err));
    }
};

export type GroupMember = {
    id: number;
    name: string;
    email: string | null;
    is_guest: boolean;
    is_owner: boolean;
};

export type GroupMembersResponse = {
    group: {
        group_id: number;
        name: string;
        join_code: string;
        max_users: number;
        owner_id: number;
    };
    members: GroupMember[];
};

export async function getGroupMembers(joinCode: string): Promise<GroupMembersResponse> {
    try {
        const res = await axios.get(`/group/${encodeURIComponent(joinCode)}/members`);
        return res.data;
    } catch (err) {
        throw new Error(extractAxiosErrorMessage(err));
    }
};
