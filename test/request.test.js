const assert = require('node:assert/strict');
const {test} = require('node:test');
const AxiosWrapper = require('../build/cjs').default;

test('request overrides leave requestConfig unchanged', async () => {
    const api = new AxiosWrapper({config: {adapter: async (config) => ({data: config})}});
    const requestConfig = {timeout: 3000};

    const config = await api.get(
        '/',
        {},
        {
            requestConfig,
            timeout: 100,
            headers: {'X-Once': '1'},
            concurrentId: 'demo',
        },
    );

    assert.equal(config.timeout, 100);
    assert.equal(config.headers.get('X-Once'), '1');
    assert.ok(config.cancelToken);
    assert.deepEqual(requestConfig, {timeout: 3000});
});
