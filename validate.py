import json
data = json.load(open('questions.json', 'r', encoding='utf-8'))
print('题目数量:', len(data))
cats = set(q['cat'] for q in data)
types = set(q['type'] for q in data)
print('模块分类:', sorted(cats))
print('题目类型:', sorted(types))
print('第1题:', data[0]['text'][:30])
print('第60题:', data[-1]['text'][:30])

with open('quiz.html', 'r', encoding='utf-8') as f:
    html = f.read()
print('HTML文件行数:', html.count('\n') + 1)
print('包含allQuestions定义:', 'var allQuestions' in html)
print('包含fetch加载:', 'fetch(' in html)
print('包含questionsLoaded:', 'questionsLoaded' in html)
