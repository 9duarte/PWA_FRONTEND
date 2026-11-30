import { useCallback, useEffect, useState } from "react";

export interface Member {
  _id: string;
  taxNumber: number;
  photo: string;
  dataCreated?: string;
  paymentRegular?: boolean;
  cash?: number;
}

export interface GetMemberProps {
  userId: number;
}

export type MemberService = (userId: string) => Promise<Member>;

export interface GetMember {
  member: Member | null;
  isError: unknown;
  isLoading: boolean;
  load: () => void;
}

export const useGetMember = (
  service: MemberService,
  userId: string
): GetMember => {
  const [isError, setError] = useState<unknown>(false);
  const [isLoading, setLoading] = useState(false);
  const [member, setMember] = useState<Member | null>(null);

  const fetchingData = useCallback(() => {
    if (userId) {
      setLoading(true);

      service(userId)
        .then((response) => setMember(response))
        .catch((error: unknown) => {
          setError(error);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [service, userId]);

  useEffect(() => {
    fetchingData();
  }, [fetchingData]);

  return {
    member,
    isError,
    isLoading,
    load: fetchingData,
  };
};