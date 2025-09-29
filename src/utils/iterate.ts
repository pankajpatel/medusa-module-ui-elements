export const iterate = (obj: any, callback: (key: string, value: any) => any): any => {
  if (!obj || typeof obj !== 'object') {
    return obj;
  }

  const result: any = Array.isArray(obj) ? [] : {};

  Object.entries(obj).forEach(([key, value]) => {
    const transformedValue = callback(key, value);
    
    if (transformedValue !== undefined) {
      result[key] = transformedValue;
    } else if (typeof value === "object" && value !== null) {
      result[key] = iterate(value, callback);
    } else {
      result[key] = value;
    }
  });

  return result;
};
