import useSWR, { SWRConfiguration } from 'swr';

const baseUrl = 'https://app.ftoyd.com/fronttemp-service';

const fetcher = async <T>(url: string): Promise<T> => {
  const response = await fetch(`${baseUrl}${url}`);
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const useFetch = <T>(url: string, options?: SWRConfiguration) => {
  const { data, error, isValidating, mutate } = useSWR<T>(url, fetcher, options);
  return { data, error, isLoading: isValidating, mutate };
};

export const postData = async <T>(url: string, body: unknown): Promise<T> => {
  const response = await fetch(`${baseUrl}${url}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    throw new Error('Failed to post data');
  }
  return response.json();
};

export const putData = async <T>(url: string, body: unknown): Promise<T> => {
  const response = await fetch(`${baseUrl}${url}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    throw new Error('Failed to update data');
  }
  return response.json();
};

export const deleteData = async <T>(url: string): Promise<T> => {
  const response = await fetch(`${baseUrl}${url}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Failed to delete data');
  }
  return response.json();
};
