const mangoose = require('mongoose');

const contactSchema = mangoose.Schema(
    {
        name: {
            type: String,
            required: [true,"Please add the name"   ],
        },
        email: {
            type: String,
            required: [true,"Please add the email"   ],
        },
        phone: {
            type: String,
            required: [true,"Please add the phone number"   ],
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mangoose.model('Contact', contactSchema);