import { BaseClient } from './baseClient.js';

export class BookingClient extends BaseClient {

    async getAllBookings() {
        return this.get('/booking');
    }

    async getBooking(bookingId) {
        return this.get(`/booking/${bookingId}`);
    }

    async createBooking(bookingData) {
        return this.post('/booking', {
            data: bookingData
        });
    }

    async updateBooking(bookingId, bookingData) {
        return this.put(`/booking/${bookingId}`, {
            data: bookingData
        });
    }

    async partialUpdateBooking(bookingId, bookingData) {
        return this.patch(`/booking/${bookingId}`, {
            data: bookingData
        });
    }

    async deleteBooking(bookingId) {
        return this.delete(`/booking/${bookingId}`);
    }
}