import SERVER_URL from "./baseURL";
import commonAPI from "./commonAPI";

export const registerAPI = async (reqBody) => {

    return await commonAPI('POST', `${SERVER_URL}/register`, reqBody)

}

export const loginAPI = async (reqBody) => {
    return await commonAPI('POST', `${SERVER_URL}/login`, reqBody)
}

export const googleLoginAPI = async (reqBody) => {
    return await commonAPI('POST', `${SERVER_URL}/google-login`, reqBody)
}

export const addBookAPI = async (reqBody, reqHeader) => {
    return await commonAPI('POST', `${SERVER_URL}/add-book`, reqBody, reqHeader)
}

export const applyJobAPI = async (reqBody, reqHeader) => {
    return await commonAPI('POST', `${SERVER_URL}/apply-job`, reqBody, reqHeader)
}

export const getRecentBookAPI = async () => {
    return await commonAPI('GET', `${SERVER_URL}/home-books`)
}

export const getAllBookAPI = async (reqHeader, searchKey) => {
    return await commonAPI('GET', `${SERVER_URL}/all-books?search=${searchKey}`, {}, reqHeader, searchKey)
}

export const getBookDetailsAPI = async (id, reqHeader) => {
    return await commonAPI('GET', `${SERVER_URL}/view-book/${id}`, {}, reqHeader)
}

export const getBookStatusAPI = async (reqHeader) => {
    return await commonAPI('GET', `${SERVER_URL}/book-status`, {}, reqHeader)
}

export const adminGetAllBookAPI = async (reqHeader, searchKey) => {
    return await commonAPI('GET', `${SERVER_URL}/admin-get-books`, {}, reqHeader)
}

export const approveBookAPI = async (reqHeader, id) => {
    return await commonAPI('PUT', `${SERVER_URL}/admin-approve-book/${id}`, {}, reqHeader)
}

export const getUserAPI = async (reqHeader) => {
    return await commonAPI("GET", `${SERVER_URL}/admin-get-users`, {}, reqHeader)
}

export const addJobAPI = async (reqBody, reqHeader) => {
    return await commonAPI('POST', `${SERVER_URL}/add-job`, reqBody, reqHeader)
}

export const verifyPaymentAPI = async (reqBody) => {
    return await commonAPI('POST', `${SERVER_URL}/verify-payment`, reqBody)
}

export const getJobsAPI = async (reqHeader, searchKey) => {
    return await commonAPI('GET', `${SERVER_URL}/get-jobs?search=${searchKey}`, {}, reqHeader, searchKey)
}

export const delJobAPI = async (reqHeader, id) => {
    return await commonAPI('DELETE', `${SERVER_URL}/delete-job/${id}`, {}, reqHeader, id)
}

export const delBookAPI = async (reqHeader, id) => {
    return await commonAPI('DELETE', `${SERVER_URL}/delete-book/${id}`, {}, reqHeader, id)
}

export const getJobAppAPI = async (reqHeader) => {
    return await commonAPI('GET', `${SERVER_URL}/get-job-apps`, {}, reqHeader)
}

export const getPurchaseAPI = async (reqHeader) => {
    return await commonAPI('GET', `${SERVER_URL}/get-purchase-history`, {}, reqHeader)
}

export const updateProfileAPI = async (reqBody, reqHeader) => {
    return await commonAPI('PUT', `${SERVER_URL}/update-profile`, reqBody, reqHeader)
}

export const makePaymentAPI = async (reqHeader,id) => {
    return await commonAPI('GET', `${SERVER_URL}/make-payment/${id}`, {}, reqHeader)
}



