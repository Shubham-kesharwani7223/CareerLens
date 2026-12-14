// Service-flow test with database, provider and NLP dependencies mocked.
const test = require('node:test');
const assert = require('node:assert/strict');
function stub(file, exports) {
    const id = require.resolve(file);
    require.cache[id] = { id, filename: id, loaded: true, exports };
}
const storedResumeText = ('Education Bachelor degree University Skills JavaScript Python React Node.js Experience Built applications and collaborated with team. ').repeat(8);
let ai = null;
const records = [];
stub('../src/config/database', {
    resume: {
        findFirst: async ({where}) => ({ id: where.id, userId: where.userId, fileName: 'test.pdf', fileUrl: '/nonexistent.pdf', storedResumeText }),
        update: async () => ({}),
    },
    analysis: { upsert: async ({create}) => { records.push(create); return create; } },
});
stub('../src/services/nlp.engine', { runNlpAnalysis: () => ({ tfidfKeywords: [], dynamicSkills: [] }) });
stub('../src/services/llm.service', { llmAnalyzeResume: async () => ai, isGeminiOcrAvailable: () => false });
stub('../src/middlewares/errorHandler', {});
const { AnalysisService } = require('../src/services/analysis.service');
test('stored text is enough; AI failure falls back; metrics stay request-local', async () => {
    const service = new AnalysisService();
    service._ruleBasedAnalysis = () => ({ atsScore: 65, skillsScore: 70, experienceScore: 60, educationScore: 70, projectsScore: 60, keywords: ['JavaScript'], missingKeywords: [], suggestions: ['Add measurable outcomes.'] });
    ai = { ats_score: 85, skills_score: 80, experience_score: 80, education_score: 80, projects_score: 80, grammar_score: 99, matched_keywords: ['React'], missing_keywords: [], suggestions: ['Improve impact.'] };
    const Module = require('node:module');
    const load = Module._load;
    Module._load = function (request, ...args) {
        if (request === 'natural') return { PorterStemmer: { stem: word => word } };
        return load.call(this, request, ...args);
    };
    try {
    const first = await service.analyzeResume('one', 'user');
    assert.equal(first.analysisSource, 'groq');
    assert.equal(first.metrics.grammarScore, 99);
    ai = null;
    const second = await service.analyzeResume('two', 'user');
    assert.equal(second.analysisSource, 'local_nlp');
    assert.equal(second.atsScore, 65);
    assert.notEqual(second.metrics.grammarScore, 99);
    assert.equal(records.length, 2);
    } finally { Module._load = load; }
});
