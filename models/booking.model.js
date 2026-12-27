export class BookingModel {
    constructor({
        firstname = 'Wasim',
        lastname = 'Khan',
        totalprice = 1500,
        depositpaid = true,
        checkin = '2027-01-10',
        checkout = '2027-01-15',
        additionalneeds = 'Breakfast'
    } = {}) {
        this.firstname = firstname;
        this.lastname = lastname;
        this.totalprice = totalprice;
        this.depositpaid = depositpaid;
        this.bookingdates = {
            checkin,
            checkout
        };
        this.additionalneeds = additionalneeds;
    }

    toJSON() {
        return {
            firstname: this.firstname,
            lastname: this.lastname,
            totalprice: this.totalprice,
            depositpaid: this.depositpaid,
            bookingdates: this.bookingdates,
            additionalneeds: this.additionalneeds
        };
    }
}