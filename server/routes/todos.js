const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Todo = require('../models/Todo');
const TodoHistory = require('../models/TodoHistory');

// @route   GET api/todos
// @desc    Get all todos for user
// @access  Private
router.get('/', auth, async (req, res) => {
    try {
        const todos = await Todo.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.json(todos);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST api/todos
// @desc    Create a todo
// @access  Private
router.post('/', auth, async (req, res) => {
    try {
        const newTodo = new Todo({
            title: req.body.title,
            user: req.user.id
        });

        const todo = await newTodo.save();

        // Log history
        const history = new TodoHistory({
            user: req.user.id,
            todoId: todo._id,
            action: 'created',
            newTitle: todo.title
        });
        await history.save();

        res.json(todo);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   PUT api/todos/:id
// @desc    Update todo (complete/incomplete or title)
// @access  Private
router.put('/:id', auth, async (req, res) => {
    try {
        let todo = await Todo.findById(req.params.id);

        if (!todo) return res.status(404).json({ msg: 'Todo not found' });

        // Make sure user owns todo
        if (todo.user.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'Not authorized' });
        }

        const { title, isCompleted } = req.body;
        const todoFields = {};

        let action = '';
        const previousTitle = todo.title;
        let newTitleStr = '';

        if (title && title !== todo.title) {
            todoFields.title = title;
            action = 'updated';
            newTitleStr = title;
        }

        if (typeof isCompleted === 'boolean' && isCompleted !== todo.isCompleted) {
            todoFields.isCompleted = isCompleted;
            action = isCompleted ? 'completed' : 'uncompleted';
        }

        todo = await Todo.findByIdAndUpdate(
            req.params.id,
            { $set: todoFields },
            { new: true }
        );

        // Log history if there was an action
        if (action) {
            const historyFields = {
                user: req.user.id,
                todoId: todo._id,
                action: action
            };

            if (action === 'updated') {
                historyFields.previousTitle = previousTitle;
                historyFields.newTitle = newTitleStr;
            } else {
                historyFields.newTitle = todo.title; // For context
            }

            const history = new TodoHistory(historyFields);
            await history.save();
        }

        res.json(todo);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   DELETE api/todos/:id
// @desc    Delete todo
// @access  Private
router.delete('/:id', auth, async (req, res) => {
    try {
        let todo = await Todo.findById(req.params.id);

        if (!todo) return res.status(404).json({ msg: 'Todo not found' });

        // Make sure user owns todo
        if (todo.user.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'Not authorized' });
        }

        const deletedTitle = todo.title;

        await Todo.findByIdAndDelete(req.params.id);

        // Log history
        const history = new TodoHistory({
            user: req.user.id,
            todoId: req.params.id, // Store ID even if deleted for reference
            action: 'deleted',
            previousTitle: deletedTitle
        });
        await history.save();

        res.json({ msg: 'Todo removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
