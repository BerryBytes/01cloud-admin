import axios from 'axios';

const mockDispatch = jest.fn();
const mockToastError = jest.fn();

jest.mock('../redux/createStore', () => () => ({ store: { dispatch: mockDispatch } }));
jest.mock('../components/toast/Toast', () => ({ __esModule: true, default: { error: (...args) => mockToastError(...args) } }));

// Registers the app's interceptors on the global axios instance.
require('./configureAxios');

function respondWith(outcome) {
  const calls = [];
  axios.defaults.adapter = (config) => {
    calls.push(config);
    const response = { data: outcome.data, status: outcome.status, statusText: '', headers: {}, config };
    if (outcome.status >= 400) {
      return Promise.reject(
        new axios.AxiosError('bad status', axios.AxiosError.ERR_BAD_RESPONSE, config, null, response)
      );
    }
    return Promise.resolve(response);
  };
  return calls;
}

describe('configureAxios', () => {
  const originalAdapter = axios.defaults.adapter;

  beforeEach(() => {
    window.localStorage.clear();
    window.config = {};
    mockDispatch.mockClear();
    mockToastError.mockClear();
  });

  afterAll(() => {
    axios.defaults.adapter = originalAdapter;
  });

  it('sends X-CUSTOM-AUTH when a token is stored', async () => {
    window.localStorage.setItem('X-Custom-Auth', 'token-123');
    const calls = respondWith({ status: 200, data: {} });
    await axios.get('/ping');
    expect(calls[0].headers.get('X-CUSTOM-AUTH')).toBe('token-123');
  });

  it('omits X-CUSTOM-AUTH when no token is stored', async () => {
    const calls = respondWith({ status: 200, data: {} });
    await axios.get('/ping');
    expect(calls[0].headers.has('X-CUSTOM-AUTH')).toBe(false);
  });

  it('omits X-CUSTOM-AUTH in legacy auth mode', async () => {
    window.config = { REACT_APP_AUTH0_MODE: 'Legacy' };
    window.localStorage.setItem('X-Custom-Auth', 'token-123');
    const calls = respondWith({ status: 200, data: {} });
    await axios.get('/ping');
    expect(calls[0].headers.has('X-CUSTOM-AUTH')).toBe(false);
  });

  it('unwraps { success, message, data } responses', async () => {
    respondWith({ status: 200, data: { success: 1, message: 'ok', data: { id: 1 }, count: 4 } });
    const response = await axios.get('/items');
    expect(response.data).toEqual({ id: 1 });
    expect(response.message).toBe('ok');
    expect(response.count).toBe(4);
  });

  it('logs out on 401 invalid session', async () => {
    respondWith({ status: 401, data: { error: 'invalid session' } });
    await expect(axios.get('/items')).rejects.toBeDefined();
    expect(mockToastError).toHaveBeenCalledWith('invalid session');
    expect(mockDispatch).toHaveBeenCalledWith(expect.objectContaining({ type: expect.any(String) }));
  });

  it('does not log out on other 401 errors', async () => {
    respondWith({ status: 401, data: { error: 'forbidden' } });
    await expect(axios.get('/items')).rejects.toBeDefined();
    expect(mockDispatch).not.toHaveBeenCalled();
  });

  it('copies message to error when the API reports success: 0', async () => {
    respondWith({ status: 400, data: { success: 0, message: 'bad input' } });
    const error = await axios.get('/items').catch((e) => e);
    expect(error.response.data.error).toBe('bad input');
  });
});
