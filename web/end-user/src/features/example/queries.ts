import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { itemApi, itemKeys } from "./api.ts";

export function useItems(page = 1, limit = 20) {
  return useQuery({
    queryKey: itemKeys.list(page, limit),
    queryFn: () => itemApi.list(page, limit),
  });
}

export function useItem(id: number) {
  return useQuery({
    queryKey: itemKeys.detail(id),
    queryFn: () => itemApi.getById(id),
    enabled: id > 0,
  });
}

export function useCreateItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: itemApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: itemKeys.all });
    },
  });
}
