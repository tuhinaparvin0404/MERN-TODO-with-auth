const mongoose = require('mongoose');

const TodoHistorySchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    todoId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Todo'
    },
    action: {
        type: String,
        enum: ['created', 'updated', 'deleted', 'completed', 'uncompleted'],
        required: true
    },
    previousTitle: {
        type: String
    },
    newTitle: {
        type: String
    },
    timestamp: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('TodoHistory', TodoHistorySchema);
