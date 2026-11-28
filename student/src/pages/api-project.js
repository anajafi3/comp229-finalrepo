const API_BASE = "/api/projects";

const handleResponse = async (response) => {
  try {
    const data = await response.json();
    return data;
  } catch (err) {
    console.error("Failed to parse response JSON:", err);
    throw err;
  }
};

const handleError = (err) => {
  console.error("API call failed:", err);
  throw err;
};

const create = async (project, { t } = {}) => {
  try {
    const headers = {
      Accept: "application/json",
      "Content-Type": "application/json",
    };

    if (t) {
      headers.Authorization = `Bearer ${t}`;
    }

    const response = await fetch(API_BASE, {
      method: "POST",
      headers,
      body: JSON.stringify(project),
    });
    return await handleResponse(response);
  } catch (err) {
    return handleError(err);
  }
};
const list = async (signal) => {
  try {
    const response = await fetch(API_BASE, {
      method: "GET",
      signal,
    });
    return await handleResponse(response);
  } catch (err) {
    return handleError(err);
  }
};

const read = async ({ projectId }, signal) => {
  try {
    const response = await fetch(`${API_BASE}/${projectId}`, {
      method: "GET",
      signal,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    });
    return await handleResponse(response);
  } catch (err) {
    return handleError(err);
  }
};

const update = async ({ projectId }, { t } = {}, project) => {
  try {
    const headers = {
      Accept: "application/json",
      "Content-Type": "application/json",
    };
    if (t) {
      headers.Authorization = `Bearer ${t}`;
    }

    const response = await fetch(`${API_BASE}/${projectId}`, {
      method: "PUT",
      headers,
      body: JSON.stringify(project),
    });
    return await handleResponse(response);
  } catch (err) {
    return handleError(err);
  }
};

const remove = async ({ projectId }, { t } = {}) => {
  try {
    const headers = {
      Accept: "application/json",
      "Content-Type": "application/json",
    };
    if (t) {
      headers.Authorization = `Bearer ${t}`;
    }

    const response = await fetch(`${API_BASE}/${projectId}`, {
      method: "DELETE",
      headers,
    });
    return await handleResponse(response);
  } catch (err) {
    return handleError(err);
  }
};

export { create, list, read, update, remove };
