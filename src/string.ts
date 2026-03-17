const truncate = (str?: any, len?: any, omission = '...') => {
    str = String(str);
    len = len ? Math.round(len) : NaN;
    omission = String(omission);

    if (isNaN(len)) {
        return '';
    }

    if (str.length <= len) {
        return str;
    }
    return str.slice(0, len - omission.length) + omission;
}

export { truncate }