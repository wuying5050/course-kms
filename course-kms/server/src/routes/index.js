const express = require('express');
const auth = require('../middleware/auth');
const AuthController = require('../controllers/auth.controller');
const NotebookController = require('../controllers/notebook.controller');
const NoteController = require('../controllers/note.controller');
const TodoController = require('../controllers/todo.controller');
const FileController = require('../controllers/file.controller');
const ToolController = require('../controllers/tool.controller');
const upload = require('../middleware/upload');

const router = express.Router();

router.post('/auth/login', AuthController.login.bind(AuthController));
router.get('/auth/me', auth, AuthController.getMe.bind(AuthController));

router.get('/notebooks', auth, NotebookController.list.bind(NotebookController));
router.get('/notebooks/:id', auth, NotebookController.getById.bind(NotebookController));
router.post('/notebooks', auth, NotebookController.create.bind(NotebookController));
router.put('/notebooks/:id', auth, NotebookController.update.bind(NotebookController));
router.delete('/notebooks/:id', auth, NotebookController.delete.bind(NotebookController));

router.get('/notes', auth, NoteController.list.bind(NoteController));
router.get('/notes/:id', auth, NoteController.getById.bind(NoteController));
router.post('/notes', auth, NoteController.create.bind(NoteController));
router.put('/notes/:id', auth, NoteController.update.bind(NoteController));
router.delete('/notes/:id', auth, NoteController.delete.bind(NoteController));
router.post('/notes/:id/attachments', auth, upload.single('file'), NoteController.addAttachment.bind(NoteController));
router.delete('/notes/:id/attachments/:attachmentId', auth, NoteController.deleteAttachment.bind(NoteController));

router.get('/todos', auth, TodoController.list.bind(TodoController));
router.get('/todos/:id', auth, TodoController.getById.bind(TodoController));
router.post('/todos', auth, TodoController.create.bind(TodoController));
router.put('/todos/:id', auth, TodoController.update.bind(TodoController));
router.patch('/todos/:id/toggle', auth, TodoController.toggle.bind(TodoController));
router.delete('/todos/:id', auth, TodoController.delete.bind(TodoController));
router.delete('/todos/completed', auth, TodoController.deleteCompleted.bind(TodoController));

router.post('/files/upload', auth, upload.single('file'), FileController.upload.bind(FileController));
router.get('/files/:filename/download', FileController.download.bind(FileController));
router.get('/files/:id/info', auth, FileController.getInfo.bind(FileController));
router.delete('/files/:id', auth, FileController.delete.bind(FileController));

router.post('/tools/summarize', auth, ToolController.summarize.bind(ToolController));
router.post('/tools/summarize-text', auth, ToolController.summarizeText.bind(ToolController));
router.post('/tools/translate', auth, ToolController.translate.bind(ToolController));
router.post('/tools/ocr', auth, upload.single('file'), ToolController.ocr.bind(ToolController));
router.post('/tools/fetch-url', auth, ToolController.fetchUrl.bind(ToolController));
router.post('/tools/generate-anki', auth, ToolController.generateAnki.bind(ToolController));
router.post('/tools/transcribe', auth, upload.single('file'), ToolController.transcribe.bind(ToolController));
router.post('/tools/video-extract', auth, ToolController.videoExtract.bind(ToolController));

module.exports = router;
