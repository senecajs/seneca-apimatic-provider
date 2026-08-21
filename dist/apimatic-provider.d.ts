type ApimaticProviderOptions = {
    sdk?: Record<string, any>;
    test?: boolean;
    testopts?: Record<string, any>;
};
declare function ApimaticProvider(this: any, options: ApimaticProviderOptions): {
    exports: {
        sdk: () => any;
    };
};
export default ApimaticProvider;
