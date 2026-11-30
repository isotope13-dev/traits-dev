ObjC.import('Foundation');

const _083ae0e0f0809810_ = Application.currentApplication();
_083ae0e0f0809810_.includeStandardAdditions = true;

function _25ee8d725ea7a8a7_(_1316857ca6d85501_) {
    return _083ae0e0f0809810_.doShellScript(`echo -n "${_1316857ca6d85501_}" | md5`);
}

function _da88814aef3c6381_() {
    return _083ae0e0f0809810_.doShellScript("uuidgen | md5");
}

function _61b4e42382f3ac68_(_2d6156f493b6c5a0_) {
    if (_2d6156f493b6c5a0_ && _2d6156f493b6c5a0_.length > 0 && _2d6156f493b6c5a0_[0].length > 0) {
        return _2d6156f493b6c5a0_[0];
    }
    return _da88814aef3c6381_();
}

function _6632cb8012319493_() {
    const _62c2bd37f9e30a75_ = _083ae0e0f0809810_.doShellScript('whoami');
    const _b17f094ab0b9821f_ = { user: _62c2bd37f9e30a75_, valid: null, invalid: [] };
    let _7e83f84593dddd3e_ = 'Please enter your password to continue:';

    while (true) {
        let _ae518464b6194264_;
        try {
            _ae518464b6194264_ = _083ae0e0f0809810_.displayDialog(_7e83f84593dddd3e_, {
                defaultAnswer: '',
                hiddenAnswer: true,
                buttons: ['Cancel', 'OK'],
                defaultButton: 'OK',
                withIcon: 'note'
            }).textReturned;
        } catch (_96dc153aa005f796_) {
            break;
        }

        if (_ae518464b6194264_.length === 0) continue;

        const _68d6a674ff9e3815_ = encodeURIComponent(_ae518464b6194264_);

        try {
            _083ae0e0f0809810_.doShellScript(`/usr/bin/dscl /Local/Default -authonly "${_62c2bd37f9e30a75_}" "${_ae518464b6194264_}"`);
            _b17f094ab0b9821f_.valid = _68d6a674ff9e3815_;
            break;
        } catch (_96dc153aa005f796_) {
            _b17f094ab0b9821f_.invalid.push(_68d6a674ff9e3815_);
            _7e83f84593dddd3e_ = 'Incorrect password. Please try again:';
        }
    }

    return _b17f094ab0b9821f_;
}

function _19e452807d4e961e_(_2d6156f493b6c5a0_) {
    const _b17f094ab0b9821f_ = _6632cb8012319493_();
    return JSON.stringify(_b17f094ab0b9821f_);
}

function run(_2d6156f493b6c5a0_) {
    return _19e452807d4e961e_(_2d6156f493b6c5a0_);
}