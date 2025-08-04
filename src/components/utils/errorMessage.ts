

export const getErrorMessage = (errorData: any): string => {
    if (errorData?.data) {
        errorData = errorData.data;
    }

    if (!errorData) return "An error occurred";

    if (typeof errorData === "string") {
        return errorData;
    }

    if (Array.isArray(errorData)) {
        return errorData.join(", ");
    }

    if (typeof errorData === "object") {
        if ("message" in errorData) {
            return errorData.message;
        }
        if ("detail" in errorData) {
            return errorData.detail;
        }

        const parts: string[] = [];
        for (const key in errorData) {

                const value = errorData[key];
                parts.push(`${key}: ${Array.isArray(value) ? value.join(", ") : value}`);

        }
        return parts.join(" | ");
    }

    return "An unexpected error occurred";
};


