const API_BASE_URL = "http://localhost:8080/v1";

const request = async <T>(path: string, options?: RequestInit): Promise<T> => {
    const response = await fetch(`${API_BASE_URL}${path}`, {
        headers: {
            "Content-Type": "application/json",
            ...options?.headers,
        },
        ...options,
    });

    if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
    }

    if (response.status === 204) {
        return undefined as T;
    }

    return response.json() as Promise<T>;
};

export const createLeague = async (
    teams: Array<{ name: string; power: number }>,
): Promise<{ league_id: string }> =>
    request<{ league_id: string }>("/leagues", {
        method: "POST",
        body: JSON.stringify({ teams }),
    });


export const DEFAULT_TEAMS = [
    { name: "Liverpool", power: 90 },
    { name: "Manchester City", power: 88 },
    { name: "Chelsea", power: 85 },
    { name: "Arsenal", power: 80 },
];
