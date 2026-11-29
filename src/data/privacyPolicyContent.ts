export type PrivacyPolicyLocale = 'Ko-KR' | 'en-US';

export interface PrivacyPolicyTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface PrivacyPolicyCallout {
  label?: string;
  text: string;
}

export interface PrivacyPolicySubsection {
  id: string;
  title: string;
  paragraphs?: string[];
  items?: string[];
  ordered?: boolean;
  afterParagraphs?: string[];
}

export interface PrivacyPolicySection {
  id: string;
  number?: string;
  title: string;
  summary?: string;
  paragraphs?: string[];
  items?: string[];
  ordered?: boolean;
  afterParagraphs?: string[];
  callout?: PrivacyPolicyCallout;
  table?: PrivacyPolicyTable;
  subsections?: PrivacyPolicySubsection[];
}

export interface PrivacyPolicyMetaItem {
  label: string;
  value: string;
}

export interface PrivacyPolicyDocument {
  locale: PrivacyPolicyLocale;
  htmlLang: 'ko-KR' | 'en-US';
  pageTitle: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  meta?: PrivacyPolicyMetaItem[];
  lead?: string | string[];
  sections: PrivacyPolicySection[];
}

export const PRIVACY_POLICY_DOCUMENTS: Record<PrivacyPolicyLocale, PrivacyPolicyDocument> = {
  'Ko-KR': {
    locale: 'Ko-KR',
    htmlLang: 'ko-KR',
    pageTitle: '개인정보 처리방침',
    eyebrow: '수능타임',
    title: '개인정보 처리방침',
    meta: [{ label: '시행일자', value: '2026년 11월 27일' }],
    lead: [
      '수능타임(이하 "앱")은 이용자의 개인정보를 중요하게 생각하며, 「개인정보 보호법」 등 관련 법령에 따라 개인정보의 처리와 보호에 관한 사항을 다음과 같이 안내합니다.',
      '앱은 인터넷 접속 권한을 사용하지 않으며, 운영자 서버로 데이터를 전송하거나 계정을 통해 데이터를 동기화하는 기능이 없습니다. 이용자가 입력하거나 선택한 데이터는 앱의 기능을 제공하기 위하여 이용자의 기기 안에서만 저장·처리됩니다.',
      '이용자가 입력하는 내용(예약 제목, 메모, 그룹 이름 등)에 따라 개인정보가 포함될 수 있으며, 백업 파일과 진단 로그에도 개인정보가 포함될 수 있습니다.',
    ],
    sections: [
      {
        id: 'ko-summary',
        title: '개인정보 처리방침 요약',
        table: {
          headers: ['항목', '내용'],
          rows: [
            [
              '처리 항목',
              '예약·그룹·D-Day 정보, 이용자가 선택한 오디오·이미지 파일, 검색어(최근 5개), 앱 설정·타종·스톱워치 설정, 오디오 출력 기기 정보, (개발자 모드에서 이용자가 켠 경우) 기기·진단 로그',
            ],
            [
              '처리 목적',
              '알람·타이머·타종 기능 제공, 그룹·일정 관리, 사운드 관리, 검색, 백업·복원, 오류 분석',
            ],
            ['저장 위치', '이용자 기기 내부 (운영자 서버로 전송하지 않음)'],
            [
              '보유 기간',
              '이용자가 삭제·초기화하거나 앱을 삭제할 때까지 (이용자가 내보낸 백업 파일과 로그 사본은 이용자가 삭제할 때까지)',
            ],
            ['제3자 제공', '없음 (이용자가 직접 선택하는 저장 위치 제외)'],
            ['처리 위탁', '없음'],
            ['국외 이전', '없음'],
            ['문의처', '개인정보 보호책임자 및 고충 처리, 권익침해 구제 항목 참조'],
          ],
        },
      },
      {
        id: 'ko-purpose',
        title: '개인정보의 처리 목적',
        paragraphs: ['앱은 다음 목적을 위하여 이용자 데이터를 처리합니다.'],
        ordered: true,
        items: [
          '예약 및 알람 기능 제공: 예약 시간, 반복 일정, 사운드 및 알림 설정의 저장과 실행',
          '그룹 및 일정 관리: 그룹, 일정, D-Day, 관련 메모와 이미지의 관리',
          '사운드 관리: 이용자가 선택·추가한 오디오 파일을 알람·타이머 재생에 사용',
          '통합 검색: 예약, 그룹, 사운드, 앱 설정 검색',
          '타이머 및 타종 기능: 타이머·스톱워치 설정, 사용자 정의 구성, 북마크, 환경설정의 저장과 실행',
          '오디오 출력 기기 선택: 블루투스 등 출력 기기를 식별하고 예약 재생 시 출력 장치를 선택',
          '백업 및 복원: 이용자가 선택한 데이터를 파일로 내보내거나 기존 백업 파일을 불러옴',
          '오류 분석 및 기능 개선: 개발자 모드에서 이용자가 진단 로그 기록을 켠 경우 실행 과정·기기 환경·오류 정보를 기록',
        ],
        afterParagraphs: [
          '위 데이터는 이용자의 기기 안에서만 처리되며 운영자가 수집하거나 보관하지 않습니다.',
        ],
      },
      {
        id: 'ko-items-and-methods',
        title: '처리하는 개인정보의 항목 및 처리 방법',
        paragraphs: [
          '앱은 이용자가 직접 입력하거나 선택한 데이터와, 앱 기능 수행 과정에서 필요한 기기 정보를 기기 안에서 처리합니다. 앱은 이름, 연락처, 주민등록번호 등 고유식별정보를 수집하지 않으며, 별도의 회원가입도 요구하지 않습니다. 이용자가 메모 등에 직접 입력한 내용은 이용자의 기기에만 저장되며 운영자가 수집하지 않습니다.',
        ],
        subsections: [
          {
            id: 'ko-item-schedule-group',
            title: '1. 예약 및 그룹 데이터',
            items: [
              '예약 제목 및 메모',
              '예약 시간, 날짜, 반복 요일 및 반복 설정, 반복 횟수',
              '예약 유형 및 사용자 정의 타종 구성',
              '사운드 이름, 음량, 진동 및 재생 관련 설정',
              '예약에 선택한 오디오 출력 기기 정보(아래 "5. 오디오 출력 기기 정보" 참조)',
              '그룹 이름, 그룹 색상, 그룹 이미지 경로',
              'D-Day 제목 및 목표 날짜',
              '이용자가 직접 설정한 배지 문구 및 표시 옵션',
            ],
          },
          {
            id: 'ko-item-user-media',
            title: '2. 사용자 미디어 데이터',
            items: [
              '이용자가 선택한 오디오 파일',
              '사용자 오디오 파일명 및 저장 경로',
              '오디오 파일의 재생 시간 및 관련 정보',
              '예약 및 그룹에 연결된 이미지 파일',
              '이미지·오디오 파일에 접근하기 위한 URI 또는 파일 경로',
              '영어 듣기평가 음원으로 이용자가 선택한 파일의 이름과 URI',
            ],
            afterParagraphs: [
              '이용자가 파일이나 폴더를 선택하여 사운드를 추가하는 경우, 해당 파일은 앱 전용 저장소에 복사되어 사용될 수 있습니다.',
            ],
          },
          {
            id: 'ko-item-search',
            title: '3. 검색 데이터',
            items: ['이용자가 입력한 검색어', '최근 검색 기록'],
            afterParagraphs: [
              '최근 검색어는 최대 5개까지 기기 내부에 저장되며, 항목별로 삭제할 수 있습니다.',
            ],
          },
          {
            id: 'ko-item-settings',
            title: '4. 앱 설정, 타종 및 스톱워치 데이터',
            items: [
              '화면 및 테마 설정',
              '사운드 및 알림 설정',
              '타종 타이머 사용자 정의 구성, 시험장 소음 설정',
              '스톱워치 구간 기록',
              '사용자 북마크 및 북마크 폴더',
              '기타 이용자가 직접 지정한 앱 환경설정',
            ],
          },
          {
            id: 'ko-item-audio-output',
            title: '5. 오디오 출력 기기 정보',
            paragraphs: [
              '이용자가 예약에서 오디오 출력 기기를 선택하거나 관련 기능을 사용하는 경우, 다음 정보가 기기 안에서 조회·처리됩니다. 앱은 시작 시 근처 기기(블루투스 연결) 권한을 요청하며, 권한이 허용된 경우 현재 연결된 기기뿐 아니라 이 기기에 등록(페어링)된 블루투스 오디오 기기의 목록도 조회합니다.',
            ],
            items: [
              '오디오 출력 기기의 이름',
              '기기 유형 및 제품명',
              '운영체제에서 제공하는 기기 식별정보',
              '접근이 허용되는 경우 블루투스 MAC 주소',
            ],
            afterParagraphs: [
              '이용자가 예약에 블루투스 기기를 선택하면 해당 기기의 MAC 주소와 이름이 예약 데이터로 저장되며, 백업 파일에도 포함됩니다. 이 정보는 출력 기기를 식별하고 예약 재생 시 적절한 출력 장치를 선택하기 위한 목적으로만 사용됩니다.',
            ],
          },
          {
            id: 'ko-item-device-diagnostic',
            title: '6. 기기 및 진단 정보',
            paragraphs: [
              'Live Update 진단 화면은 설정에서 열 수 있으며, 알림·정확한 알람 권한 상태와 기기 정보(제조사, 모델, Android 버전, One UI 버전, 보안 패치 수준)를 화면에 표시합니다. 이 화면은 정보를 표시만 하며 저장하거나 전송하지 않습니다.',
              '진단 로그 기록은 개발자 모드가 켜진 경우에만 사용할 수 있는 개발자용 기능이며, 기본적으로 꺼져 있습니다. 이용자가 개발자 모드에서 기록을 켠 경우 다음 정보가 기록될 수 있습니다.',
            ],
            items: [
              '기기 제조사 및 브랜드, 기기 모델 및 기기명',
              'Android 운영체제 버전 및 SDK 정보',
              'One UI 버전 및 관련 시스템 정보',
              '보안 패치 수준 및 빌드 정보',
              '앱 실행 및 종료 기록',
              '예약 실행 및 오디오 재생 상태',
              '앱의 성능, 렌더링 및 오류 관련 로그',
              '앱 프로세스의 Logcat 및 관련 시스템 진단 로그',
              '진단 과정에서 발생한 파일 URI 및 기기 관련 정보',
            ],
            afterParagraphs: [
              '로그 파일은 앱 전용 외부 저장소에 만들어지며, 기록을 켜거나 끌 때 공용 다운로드 폴더에도 사본이 저장됩니다. 진단 로그에는 파일명, 파일 경로 등 개인정보가 포함될 수 있으므로, 로그 파일을 외부에 전달하기 전에 내용을 확인하시기 바랍니다. 기록이 꺼져 있으면 위 정보는 파일로 기록되지 않습니다.',
            ],
          },
          {
            id: 'ko-item-permissions',
            title: '7. 앱이 사용하는 접근 권한',
            items: [
              '알림, 정확한 알람, 전체 화면 알림, 부팅 완료 수신: 알람·타이머 실행과 알림 표시',
              '오디오 파일 읽기: 이용자가 사운드를 추가할 때 파일 접근',
              '근처 기기(블루투스 연결): 오디오 출력 기기 조회와 선택',
              '진동, 화면 켜짐 유지(WAKE_LOCK), 포그라운드 서비스(미디어 재생): 알람 재생 유지',
            ],
            afterParagraphs: [
              '권한을 허용하지 않아도 해당 기능만 제한될 수 있으며, 앱의 다른 기능은 이용할 수 있습니다.',
            ],
          },
          {
            id: 'ko-processing-method',
            title: '개인정보 처리 방법',
            paragraphs: [
              '앱은 이용자가 앱 화면에서 직접 입력·선택하거나, 앱 기능 수행 중 기기에서 자동 생성되는 정보를 기기 안에서 처리하는 방식으로만 개인정보를 처리합니다. 운영자가 이용자의 기기에서 개인정보를 원격으로 수집하지 않습니다.',
            ],
          },
        ],
      },
      {
        id: 'ko-storage-and-transfer',
        title: '개인정보의 저장 위치 및 외부 전송',
        ordered: true,
        items: [
          '앱은 예약, 그룹, 사용자 사운드 등의 데이터를 Room 데이터베이스에, 검색 기록과 설정 등은 SharedPreferences에, 이용자가 추가한 오디오·이미지 파일은 앱 전용 저장소에 저장합니다.',
          '앱은 현재 버전 기준으로 인터넷 접속 권한을 사용하지 않으며, 자체 운영 서버를 통한 개인정보 전송, 외부 인공지능(AI) API 호출, 외부 HTTP API를 통한 데이터 전송 기능을 제공하지 않습니다.',
          '앱은 이용자의 개인정보를 광고, 통계 분석 또는 이용자 추적 목적으로 외부 서버에 자동 전송하지 않으며, 광고·분석 SDK를 사용하지 않습니다.',
          'Android 운영체제의 클라우드 백업과 기기 간 데이터 전송에 대해서는 앱의 자동 백업을 비활성화하고, 모든 데이터를 제외하는 규칙을 적용하고 있습니다.',
          '백업: 이용자가 백업 기능을 실행하면 예약, 그룹, 사용자 사운드 목록, 설정, 이용자가 추가한 오디오·이미지 파일이 하나의 ZIP 파일로 만들어집니다. 파일은 기본적으로 기기의 공용 다운로드 폴더에 저장되며, 이용자가 저장 폴더를 직접 지정한 경우 그 폴더에 저장됩니다. 공용 다운로드 폴더는 다른 앱과 이용자가 접근할 수 있는 영역입니다. 백업 ZIP 파일은 암호화되지 않습니다.',
          '내보내기: 타종·스톱워치 설정 JSON 파일과 스톱워치 구간 기록(.txt) 파일은 이용자가 파일 저장 화면에서 저장 위치를 직접 선택하며, 선택한 위치에 저장됩니다.',
          '가져오기: 이용자는 앱의 복원 기능으로, 또는 다른 앱에서 백업 파일(ZIP, JSON)을 열거나 공유하는 방법으로 백업 데이터를 앱으로 가져올 수 있습니다.',
        ],
      },
      {
        id: 'ko-third-party',
        title: '개인정보의 제3자 제공',
        paragraphs: [
          '앱 운영자는 이용자의 데이터를 임의로 제3자에게 제공하거나 공유하지 않습니다. 다만 다음과 같은 이용자 주도의 외부 서비스 이용은 예외적으로 발생할 수 있으며, 이는 앱 운영자가 제3자에게 제공하는 것이 아니라 이용자가 직접 선택하는 행위입니다.',
        ],
        ordered: true,
        items: [
          '백업·내보내기 저장 위치 선택: 이용자가 백업 저장 폴더나 내보내기 저장 위치로 외부 클라우드 파일 제공자의 폴더를 직접 선택하는 경우, 앱은 이용자가 지정한 위치에 파일을 기록합니다. 이때 해당 파일 제공자는 자체 개인정보 처리방침에 따라 파일을 저장하거나 처리할 수 있습니다.',
          '외부 앱 연결: 이용자가 설정의 Instagram 항목을 선택하는 경우, 외부 브라우저 또는 Instagram 앱이 실행될 수 있습니다.',
        ],
        afterParagraphs: [
          '위 외부 서비스의 개인정보 처리 및 보유에 관한 사항은 해당 서비스 제공자의 정책을 따릅니다.',
        ],
      },
      {
        id: 'ko-additional-use',
        title: '개인정보의 추가적인 이용·제공',
        paragraphs: [
          '앱은 이용자의 동의 없이 개인정보를 당초 수집 목적 외의 용도로 추가 이용하거나 제3자에게 추가 제공하지 않습니다.',
        ],
      },
      {
        id: 'ko-consignment',
        title: '개인정보 처리업무의 위탁',
        paragraphs: [
          '앱은 개인정보 처리업무를 외부 업체에 위탁하지 않습니다. 이용자가 외부 클라우드 저장 서비스 등을 직접 선택하여 저장하는 경우에는 해당 서비스 제공자의 자체 처리 정책이 적용됩니다.',
        ],
      },
      {
        id: 'ko-overseas-transfer',
        title: '개인정보의 국외 이전',
        paragraphs: [
          '앱은 개인정보를 국외로 이전하지 않습니다. 다만 이용자가 직접 선택한 외부 클라우드 파일 제공자가 국외에서 데이터를 처리하는 경우, 이는 해당 서비스 제공자의 정책에 따릅니다.',
        ],
      },
      {
        id: 'ko-retention',
        title: '개인정보의 보유 및 이용 기간',
        paragraphs: [
          '앱은 개인정보를 별도의 운영자 서버에 보관하지 않으며, 기기 안에 저장되는 이용자 데이터는 다음과 같이 관리됩니다.',
        ],
        ordered: true,
        items: [
          '예약 및 그룹 데이터: 이용자가 앱 안에서 삭제하거나 앱 데이터를 초기화할 때까지',
          '사용자 사운드 및 이미지: 이용자가 해당 항목을 삭제하거나, 더 이상 사용되지 않아 저장소 정리 기능으로 삭제될 때까지',
          '검색 기록: 최대 5개 저장, 이용자가 삭제하거나 앱 데이터를 초기화할 때까지',
          '앱 설정, 타종 및 스톱워치 데이터: 이용자가 설정을 변경하거나 초기화할 때까지',
          '진단 로그: 별도의 자동 보유기간이 없으며, 이용자가 직접 삭제하거나 앱 데이터를 초기화할 때까지',
          '백업 파일과 내보낸 파일, 다운로드 폴더에 저장된 로그 사본: 이용자가 직접 삭제할 때까지',
        ],
        afterParagraphs: [
          '법령에 따라 보존하는 개인정보 항목은 없습니다.',
          '앱 삭제 또는 앱 데이터 초기화 시 앱 전용 데이터는 Android 운영체제의 삭제 절차에 따라 제거됩니다. 단, 이용자가 별도로 내보낸 백업 파일과 공용 다운로드 폴더에 저장된 로그 사본은 앱 삭제만으로 자동 삭제되지 않을 수 있습니다.',
        ],
      },
      {
        id: 'ko-destruction',
        title: '개인정보의 파기 절차 및 방법',
        paragraphs: [
          '앱은 이용자가 삭제를 요청하거나 데이터의 보유 목적이 사라진 경우 해당 데이터를 삭제하는 기능을 제공합니다.',
        ],
        ordered: true,
        items: [
          '예약, 그룹 및 사용자 사운드는 앱 안의 데이터 관리 기능으로 삭제할 수 있습니다.',
          '검색 기록은 항목별 삭제 기능으로 삭제할 수 있습니다.',
          '앱 전용 저장소의 미디어 파일은 관련 데이터가 삭제되어 더 이상 참조되지 않는 경우 저장소 정리 기능으로 제거될 수 있습니다.',
          '앱 데이터 초기화 또는 앱 삭제 시 앱 내부 데이터 및 앱 전용 저장소의 데이터는 운영체제의 삭제 절차에 따라 제거됩니다.',
          '이용자가 직접 생성한 백업 파일, 내보낸 파일, 공용 다운로드 폴더에 저장된 로그 사본은 이용자가 해당 저장 위치에서 별도로 삭제해야 합니다.',
        ],
      },
      {
        id: 'ko-rights',
        title: '정보주체 및 법정대리인의 권리와 행사 방법',
        paragraphs: [
          '이용자(만 14세 미만 아동의 경우 법정대리인)는 「개인정보 보호법」에 따라 언제든지 다음 권리를 행사할 수 있습니다. 다만 법령에 따라 일부 권리 행사가 제한될 수 있습니다.',
        ],
        ordered: true,
        items: [
          '개인정보 처리에 관한 정보를 제공받을 권리',
          '개인정보 처리에 관한 동의 여부, 동의 범위 등을 선택하고 결정할 권리',
          '개인정보 처리 여부를 확인하고 열람 및 전송을 요구할 권리',
          '개인정보의 처리정지, 정정·삭제 및 파기를 요구할 권리(동의 철회 포함)',
          '개인정보 처리로 인하여 발생한 피해를 신속하고 공정한 절차에 따라 구제받을 권리',
          '완전히 자동화된 개인정보 처리에 따른 결정을 거부하거나 그에 대한 설명 등을 요구할 권리',
        ],
        afterParagraphs: [
          '앱은 이용자 데이터를 기기 안에서 관리하므로, 이용자는 앱의 수정·삭제·초기화 기능을 통해 직접 데이터를 관리하는 것이 가장 빠릅니다. 권리 행사와 관련한 요청은 아래 "개인정보 보호책임자 및 고충 처리, 권익침해 구제"의 이메일 주소로 요청할 수 있으며, 대리인을 통해 요청하는 경우 위임 사실을 확인할 수 있는 문서(위임장 등)를 함께 보내 주시기 바랍니다. 운영자는 요청을 받으면 지체 없이 필요한 조치를 하고 그 결과를 알려 드립니다.',
          '운영자가 열람·정정·삭제·처리정지 요구를 거절하는 경우에는 그 사유를 알려 드리며, 거절 결정에 이의가 있으면 같은 이메일 주소로 이의를 제기할 수 있습니다. 이의 제기를 받으면 지체 없이 재검토하여 결과를 알려 드립니다.',
          '앱은 정보주체의 권리·의무에 중대한 영향을 미치는 완전히 자동화된 결정을 하지 않습니다.',
          '앱은 이용자의 나이를 확인하지 않으며, 운영자는 이용자의 개인정보를 별도로 수집하지 않습니다. 만 14세 미만 아동의 개인정보가 법정대리인의 동의 없이 전달된 사실을 알게 되면 지체 없이 삭제합니다.',
        ],
      },
      {
        id: 'ko-automatic-collection',
        title: '개인정보 자동 수집 장치 및 행태정보',
        ordered: true,
        items: [
          '앱은 쿠키, 광고 식별자, 이용자 추적을 위한 웹 기반 자동 수집 장치를 설치·운영하지 않습니다.',
          '앱은 맞춤형 광고 등을 위한 행태정보를 수집하지 않으며, 인터넷 접속정보를 수집하여 외부 서버로 전송하는 기능이 없습니다.',
          '다만 이용자가 개발자 모드에서 진단 로그 기록을 켠 경우, 앱 실행 과정 및 기기 상태에 대한 진단 정보가 기기 안에 기록될 수 있습니다. 이 기능은 이용자가 언제든지 끌 수 있으며, 기록된 로그는 이용자가 직접 삭제할 수 있습니다.',
        ],
      },
      {
        id: 'ko-security-measures',
        title: '개인정보의 안전성 확보 조치',
        paragraphs: ['앱은 이용자 데이터의 안전한 관리를 위하여 다음 조치를 적용하고 있습니다.'],
        ordered: true,
        items: [
          '로컬 저장 방식: 이용자 데이터를 앱 전용 저장소 및 로컬 데이터베이스에서 관리하며, 운영자 서버로 전송하지 않습니다.',
          '앱 데이터 접근 제한: Android 운영체제가 제공하는 앱별 저장 공간 및 권한 관리 체계를 활용합니다.',
          '파일 접근 범위 제한: 오디오 및 이미지 파일은 이용자가 선택하거나 접근을 허용한 범위에서만 사용합니다.',
          '자동 백업 제한: Android 자동 백업을 비활성화하고, 클라우드 백업 및 기기 간 전송에서 모든 데이터를 제외합니다.',
          '진단 로그 제어: 진단 로그 기록은 개발자 모드에서만 사용할 수 있고 기본적으로 꺼져 있으며, 이용자가 켠 경우에만 기록합니다.',
        ],
        callout: {
          label: '이용자 유의사항',
          text: '이용자가 직접 생성하는 ZIP 백업 파일에는 별도의 앱 비밀번호 또는 암호화가 적용되지 않으며, 기본 저장 위치인 공용 다운로드 폴더는 다른 앱과 이용자가 접근할 수 있는 영역입니다. 백업 파일과 로그 파일은 안전한 저장 위치에 보관하시고, 타인에게 전달하거나 공용 클라우드에 올릴 때 주의하시기 바랍니다.',
        },
      },
      {
        id: 'ko-contact-and-remedies',
        title: '개인정보 보호책임자 및 고충 처리, 권익침해 구제',
        subsections: [
          {
            id: 'ko-dpo',
            title: '1. 개인정보 보호책임자 및 고충처리 담당',
            items: [
              '운영자: 김민성',
              '개인정보 보호책임자: 김민성',
              '이메일: mins822.csat.time@gmail.com',
            ],
            afterParagraphs: [
              '이용자의 개인정보 관련 문의, 열람, 정정, 삭제 및 처리정지 요구 등에 대하여 확인 후 관련 법령에 따라 필요한 조치를 취하고 신속하게 답변드리겠습니다.',
            ],
          },
          {
            id: 'ko-remedy-agencies',
            title: '2. 기타 개인정보 침해 신고·상담 기관',
            items: [
              '개인정보분쟁조정위원회: www.kopico.go.kr / 국번 없이 1833-6972',
              '개인정보침해 신고센터: privacy.kisa.or.kr / 국번 없이 118',
              '대검찰청 사이버수사과: www.spo.go.kr / 국번 없이 1301',
              '경찰청 사이버수사국: ecrm.cyber.go.kr / 국번 없이 182',
            ],
          },
        ],
      },
      {
        id: 'ko-policy-changes',
        title: '개인정보 처리방침의 변경',
        ordered: true,
        items: [
          '이 개인정보 처리방침은 앱의 기능, 데이터 처리 구조 또는 관련 법령의 변경에 따라 수정될 수 있습니다.',
          '처리방침을 변경하는 경우 변경 내용을 배포 페이지(스토어 등록정보 등)를 통해 시행 전에 공지합니다. 이용자의 권리에 중대한 영향을 미치는 변경은 시행 7일 전부터 공지합니다.',
        ],
        callout: {
          label: '시행일',
          text: '개인정보 처리방침 시행일: 2026년 11월 27일',
        },
      },
    ],
  },
  'en-US': {
    locale: 'en-US',
    htmlLang: 'en-US',
    pageTitle: 'Privacy Policy',
    eyebrow: 'CSAT Time',
    title: 'Privacy Policy',
    meta: [{ label: 'Effective Date', value: 'November 27, 2026' }],
    lead: [
      'CSAT Time (the "App") values user privacy and provides the following information regarding the processing and protection of personal information in accordance with applicable privacy laws.',
      'The App does not use internet access permissions, does not transmit data to an operator server, and does not provide account-based data synchronization. Data entered or selected by the user is stored and processed solely on the user’s device to provide App features.',
      'Depending on what the user enters (such as schedule titles, memos, or group names), personal information may be included, and backup files or diagnostic logs may also contain personal information.',
    ],
    sections: [
      {
        id: 'en-summary',
        title: 'Privacy Policy Summary',
        table: {
          headers: ['Category', 'Details'],
          rows: [
            [
              'Items Processed',
              'Schedule, group, and D-Day data; user-selected audio and image files; search queries (up to 5 recent); app, bell timer, and stopwatch settings; audio output device information; device and diagnostic logs (only when enabled by the user in Developer Mode)',
            ],
            [
              'Purpose of Processing',
              'Providing alarm, timer, and bell features; group and schedule management; sound management; search; backup and restore; error analysis',
            ],
            ['Storage Location', 'Locally on the user’s device (not transmitted to operator servers)'],
            [
              'Retention Period',
              'Until deleted/reset by the user or until the App is uninstalled (exported backup files and log copies are retained until deleted by the user)',
            ],
            [
              'Third-Party Provision',
              'None (excluding storage locations directly selected by the user)',
            ],
            ['Outsourcing', 'None'],
            ['Cross-Border Transfer', 'None'],
            ['Contact', 'See "Privacy Officer, Complaints, and Remedies" below'],
          ],
        },
      },
      {
        id: 'en-purpose',
        title: 'Purpose of Processing Personal Information',
        paragraphs: ['The App processes user data for the following purposes:'],
        ordered: true,
        items: [
          'Schedules and alarms: Saving and running scheduled times, recurring schedules, sound, and notification settings',
          'Groups and schedules: Managing groups, schedules, D-Day entries, and related memos and images',
          'Sound management: Using audio files selected or added by the user for alarm and timer playback',
          'Unified search: Searching schedules, groups, sounds, and App settings',
          'Timer and bell features: Saving and running timer/stopwatch settings, custom configurations, bookmarks, and preferences',
          'Audio output device selection: Identifying Bluetooth and other output devices and selecting the output device during scheduled playback',
          'Backup and restore: Exporting user-selected data to files or importing existing backup files',
          'Error analysis and improvement: Recording execution flow, device environment, and error information when diagnostic logging is enabled by the user in Developer Mode',
        ],
        afterParagraphs: [
          'All of the data above is processed solely within the user’s device and is neither collected nor stored by the operator.',
        ],
      },
      {
        id: 'en-items-and-methods',
        title: 'Items Processed and Processing Methods',
        paragraphs: [
          'The App processes data directly entered or selected by the user, along with device information required to perform App functions, locally on the device. The App does not collect unique identifying information such as names, phone numbers, or national identification numbers, nor does it require account registration. Content directly entered in memos or similar fields is stored only on the user’s device and is not collected by the operator.',
        ],
        subsections: [
          {
            id: 'en-item-schedule-group',
            title: '1. Schedule and Group Data',
            items: [
              'Schedule titles and memos',
              'Schedule times, dates, repeat days, repeat configurations, and repeat counts',
              'Schedule types and custom bell configurations',
              'Sound names, volume, vibration, and playback settings',
              'Audio output device selected for a schedule (see "5. Audio Output Device Information" below)',
              'Group names, group colors, and group image paths',
              'D-Day titles and target dates',
              'User-configured badge text and display options',
            ],
          },
          {
            id: 'en-item-user-media',
            title: '2. User Media Data',
            items: [
              'Audio files selected by the user',
              'User audio filenames and storage paths',
              'Audio playback duration and related metadata',
              'Image files linked to schedules and groups',
              'URIs or file paths used to access image and audio files',
              'Name and URI of the file selected by the user as the English listening audio track',
            ],
            afterParagraphs: [
              'When a user adds sounds by selecting files or folders, those files may be copied into the App’s private storage for playback.',
            ],
          },
          {
            id: 'en-item-search',
            title: '3. Search Data',
            items: ['Search queries entered by the user', 'Recent search history'],
            afterParagraphs: [
              'Up to 5 recent search queries are stored locally on the device and can be deleted individually.',
            ],
          },
          {
            id: 'en-item-settings',
            title: '4. App Settings, Bell Timer, and Stopwatch Data',
            items: [
              'Display and theme settings',
              'Sound and notification settings',
              'Custom bell timer configurations and exam-hall ambient noise settings',
              'Stopwatch lap records',
              'User bookmarks and bookmark folders',
              'Other preferences configured directly by the user',
            ],
          },
          {
            id: 'en-item-audio-output',
            title: '5. Audio Output Device Information',
            paragraphs: [
              'When a user selects an audio output device for a schedule or uses related features, the following information is queried and processed on the device. The App requests Nearby Devices (Bluetooth connect) permission at startup, and when granted, retrieves not only currently connected devices but also the list of Bluetooth audio devices paired with the device.',
            ],
            items: [
              'Audio output device name',
              'Device type and product name',
              'Device identifier provided by the operating system',
              'Bluetooth MAC address (where access is permitted)',
            ],
            afterParagraphs: [
              'If a user selects a Bluetooth device for a schedule, its MAC address and name are saved with the schedule data and included in backup files. This information is used solely to identify the output device and route scheduled playback appropriately.',
            ],
          },
          {
            id: 'en-item-device-diagnostic',
            title: '6. Device and Diagnostic Information',
            paragraphs: [
              'The Live Update Diagnostics screen can be opened in Settings and displays notification/exact alarm permission status along with device information (manufacturer, model, Android version, One UI version, and security patch level). This screen only displays information and does not store or transmit it.',
              'Diagnostic log recording is a developer feature available only when Developer Mode is enabled and is turned off by default. When enabled by the user in Developer Mode, the following information may be recorded:',
            ],
            items: [
              'Device manufacturer, brand, model, and device name',
              'Android OS version and SDK details',
              'One UI version and related system information',
              'Security patch level and build information',
              'App launch and termination records',
              'Schedule execution and audio playback status',
              'App performance, rendering, and error logs',
              'App process Logcat and related system diagnostic logs',
              'File URIs and device information generated during diagnostics',
            ],
            afterParagraphs: [
              'Log files are created in the App’s private external storage, and copies are also saved to the shared Downloads folder when logging is turned on or off. Because diagnostic logs may contain personal information such as filenames or file paths, please review their contents before sharing them externally. When logging is off, none of the above information is written to log files.',
            ],
          },
          {
            id: 'en-item-permissions',
            title: '7. Permissions Used by the App',
            items: [
              'Notifications, exact alarms, full-screen notifications, receive boot completed: Running alarms/timers and displaying alerts',
              'Read audio files: Accessing files when the user adds sounds',
              'Nearby devices (Bluetooth connect): Listing and selecting audio output devices',
              'Vibration, keep screen awake (WAKE_LOCK), foreground service (media playback): Maintaining reliable alarm playback',
            ],
            afterParagraphs: [
              'Even if a permission is denied, only the corresponding feature may be limited while other features of the App remain available.',
            ],
          },
          {
            id: 'en-processing-method',
            title: 'Method of Processing Personal Information',
            paragraphs: [
              'The App processes personal information solely on the device from inputs entered or selected by the user and information generated locally during App operation. The operator does not remotely collect personal information from the user’s device.',
            ],
          },
        ],
      },
      {
        id: 'en-storage-and-transfer',
        title: 'Storage Location and External Transmission',
        ordered: true,
        items: [
          'The App stores schedules, groups, and user sound data in a Room database, search history and settings in SharedPreferences, and user-added audio and image files in App-private storage.',
          'As of the current version, the App does not use internet access permissions and does not support transmitting personal data to operator servers, calling external AI APIs, or sending data via external HTTP APIs.',
          'The App does not automatically send personal information to external servers for advertising, analytics, or user tracking, and does not include advertising or analytics SDKs.',
          'For Android cloud backup and device-to-device data transfer, automatic App backup is disabled and exclusion rules are applied to all App data.',
          'Backup: When the user runs Backup, schedules, groups, user sound lists, settings, and user-added audio and image files are packaged into a single ZIP file. By default, the file is saved in the device’s shared Downloads folder, or in a folder chosen by the user. The shared Downloads folder can be accessed by other apps and users, and backup ZIP files are not encrypted.',
          'Export: Bell timer/stopwatch JSON configuration files and stopwatch lap log (.txt) files are saved to the location chosen by the user in the file-save picker.',
          'Import: Users can import backup data via the App’s Restore feature or by opening or sharing backup files (ZIP, JSON) from another app.',
        ],
      },
      {
        id: 'en-third-party',
        title: 'Provision of Personal Information to Third Parties',
        paragraphs: [
          'The operator does not arbitrarily provide or share user data with third parties. However, the following user-initiated interactions with external services may occur, which are actions chosen directly by the user rather than disclosures by the operator:',
        ],
        ordered: true,
        items: [
          'Choosing a backup or export location: If the user selects a folder provided by an external cloud storage provider for backups or exports, the App writes the file to that location, where the provider’s own privacy policy applies.',
          'Opening external apps: Selecting the Instagram option in Settings may launch an external web browser or the Instagram app.',
        ],
        afterParagraphs: [
          'Processing and retention of personal information by such external services are governed by the respective service providers’ policies.',
        ],
      },
      {
        id: 'en-additional-use',
        title: 'Additional Use or Provision of Personal Information',
        paragraphs: [
          'The App does not use personal information beyond its original purpose or provide it to third parties without user consent.',
        ],
      },
      {
        id: 'en-consignment',
        title: 'Outsourcing of Personal Information Processing',
        paragraphs: [
          'The App does not outsource personal information processing to external service providers. If a user directly chooses an external cloud storage service to save files, that provider’s own processing policies apply.',
        ],
      },
      {
        id: 'en-overseas-transfer',
        title: 'Cross-Border Transfer of Personal Information',
        paragraphs: [
          'The App does not transfer personal information abroad. If an external cloud file provider directly selected by the user processes data outside the country, that provider’s policies apply.',
        ],
      },
      {
        id: 'en-retention',
        title: 'Retention and Use Period',
        paragraphs: [
          'The App does not store personal information on an operator server. User data stored on the device is managed as follows:',
        ],
        ordered: true,
        items: [
          'Schedule and group data: Until deleted by the user within the App or until App data is reset',
          'User sounds and images: Until deleted by the user or removed via the storage cleanup feature when no longer referenced',
          'Search history: Up to 5 entries, retained until deleted by the user or until App data is reset',
          'App settings, bell timer, and stopwatch data: Until modified or reset by the user',
          'Diagnostic logs: No automatic retention limit; kept until manually deleted by the user or until App data is reset',
          'Backup files, exported files, and log copies saved in the Downloads folder: Until deleted by the user',
        ],
        afterParagraphs: [
          'No personal information items are retained pursuant to separate statutory retention mandates.',
          'When the App is uninstalled or App data is cleared, App-private data is removed according to the Android operating system’s deletion process. However, backup files exported separately by the user and log copies stored in the shared Downloads folder may not be automatically removed upon uninstallation.',
        ],
      },
      {
        id: 'en-destruction',
        title: 'Destruction Procedures and Methods',
        paragraphs: [
          'The App provides functions to delete data when requested by the user or when the purpose of retention no longer applies:',
        ],
        ordered: true,
        items: [
          'Schedules, groups, and user sounds can be deleted using the App’s data management features.',
          'Search history entries can be deleted individually.',
          'Media files in App-private storage that are no longer referenced after related data is deleted can be removed via the storage cleanup feature.',
          'Clearing App data or uninstalling the App removes internal App data and App-private storage data through the operating system’s deletion procedure.',
          'Backup files, exported files, and log copies in the shared Downloads folder created by the user must be deleted separately by the user from their storage location.',
        ],
      },
      {
        id: 'en-rights',
        title: 'Rights of Data Subjects and Legal Representatives',
        paragraphs: [
          'Users (and legal representatives for children under age 14) may exercise the following rights at any time under applicable privacy laws, subject to statutory limitations:',
        ],
        ordered: true,
        items: [
          'The right to receive information regarding the processing of personal information',
          'The right to decide whether and to what extent to consent to personal information processing',
          'The right to confirm whether personal information is being processed and to request access and transfer',
          'The right to request suspension of processing, correction, deletion, or destruction (including withdrawal of consent)',
          'The right to seek prompt and fair remedies for damages caused by personal information processing',
          'The right to refuse decisions based solely on automated processing or request an explanation thereof',
        ],
        afterParagraphs: [
          'Because the App manages user data locally on the device, using the App’s edit, delete, and reset functions is the fastest way to manage data directly. Requests to exercise your rights may be sent to the email address listed under "Privacy Officer, Complaints, and Remedies" below. Requests made through a representative must include documentation verifying authorization (such as a power of attorney). The operator will take necessary action without delay and notify the requester of the result.',
          'If the operator denies a request for access, correction, deletion, or suspension of processing, the operator will explain the reason, and the user may file an objection via the same email address. Upon receiving an objection, the operator will promptly review it and notify the user of the outcome.',
          'The App does not make fully automated decisions that have a significant impact on the rights or obligations of data subjects.',
          'The App does not verify users’ ages, and the operator does not separately collect personal information. If the operator becomes aware that personal information of a child under age 14 was received without the consent of a legal representative, it will be deleted without delay.',
        ],
      },
      {
        id: 'en-automatic-collection',
        title: 'Automatic Data Collection Tools and Behavioral Data',
        ordered: true,
        items: [
          'The App does not install or operate cookies, advertising identifiers, or web-based automatic tracking tools.',
          'The App does not collect behavioral data for targeted advertising and has no feature to collect internet connection data or transmit it to external servers.',
          'However, if the user enables diagnostic logging in Developer Mode, diagnostic information regarding App execution and device status may be recorded locally on the device. This feature can be turned off at any time, and recorded logs can be deleted directly by the user.',
        ],
      },
      {
        id: 'en-security-measures',
        title: 'Security Measures for Personal Information',
        paragraphs: ['The App applies the following measures to safeguard user data:'],
        ordered: true,
        items: [
          'Local-only storage: User data is managed in App-private storage and a local database without transmission to operator servers.',
          'App data access control: Uses the per-app storage isolation and permission controls provided by Android.',
          'Scoped file access: Audio and image files are accessed only within the scope selected or permitted by the user.',
          'Automatic backup restriction: Disables Android Auto Backup and excludes all data from cloud backups and device-to-device transfers.',
          'Diagnostic log control: Diagnostic logging is restricted to Developer Mode, disabled by default, and recorded only when enabled by the user.',
        ],
        callout: {
          label: 'User Notice',
          text: 'ZIP backup files created by the user do not have a separate App password or encryption, and the default shared Downloads folder can be accessed by other apps and users. Please store backup and log files securely and exercise caution when sharing them with others or uploading them to public cloud services.',
        },
      },
      {
        id: 'en-contact-and-remedies',
        title: 'Privacy Officer, Complaints, and Remedies',
        subsections: [
          {
            id: 'en-dpo',
            title: '1. Privacy Officer and Support Contact',
            items: [
              'Operator: Minseong Kim (김민성)',
              'Privacy Officer: Minseong Kim (김민성)',
              'Email: mins822.csat.time@gmail.com',
            ],
            afterParagraphs: [
              'We will review and promptly respond to inquiries and requests for access, correction, deletion, or suspension of processing in accordance with applicable laws.',
            ],
          },
          {
            id: 'en-remedy-agencies',
            title: '2. External Privacy Dispute & Reporting Agencies (South Korea)',
            items: [
              'Personal Information Dispute Mediation Committee: www.kopico.go.kr / 1833-6972',
              'Personal Information Infringement Report Center: privacy.kisa.or.kr / 118',
              'Supreme Prosecutors’ Office Cyber Investigation Division: www.spo.go.kr / 1301',
              'National Police Agency Cyber Investigation Bureau: ecrm.cyber.go.kr / 182',
            ],
          },
        ],
      },
      {
        id: 'en-policy-changes',
        title: 'Changes to This Privacy Policy',
        ordered: true,
        items: [
          'This Privacy Policy may be updated in response to changes in App features, data processing architecture, or applicable laws.',
          'Any changes will be announced prior to taking effect via the distribution page (such as store listings). Changes that materially affect user rights will be announced at least 7 days before taking effect.',
        ],
        callout: {
          label: 'Effective Date',
          text: 'Privacy Policy Effective Date: November 27, 2026',
        },
      },
    ],
  },
};

function escapeHtmlText(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function renderPrivacyDocumentInnerHtml(doc: PrivacyPolicyDocument): string {
  const metaHtml =
    doc.meta && doc.meta.length > 0
      ? `<dl class="privacy-meta-row">${doc.meta
          .map(
            (m) =>
              `<div class="privacy-meta-item"><dt>${escapeHtmlText(m.label)}</dt><dd>${escapeHtmlText(m.value)}</dd></div>`
          )
          .join('')}</dl>`
      : '';

  const subtitleHtml = doc.subtitle
    ? `<p class="privacy-doc-subtitle">${escapeHtmlText(doc.subtitle)}</p>`
    : '';

  const leadParagraphs = Array.isArray(doc.lead)
    ? doc.lead
    : doc.lead
      ? [doc.lead]
      : [];
  const leadHtml =
    leadParagraphs.length > 0
      ? `<div class="privacy-lead">${leadParagraphs
          .map((p) => `<p>${escapeHtmlText(p)}</p>`)
          .join('')}</div>`
      : '';

  const sectionsHtml = doc.sections
    .map((sec) => {
      const numHtml = sec.number
        ? `<span class="privacy-sec-num">${escapeHtmlText(sec.number)}</span>`
        : '';
      const summaryHtml = sec.summary
        ? `<p class="privacy-sec-summary">${escapeHtmlText(sec.summary)}</p>`
        : '';
      const paragraphsHtml = (sec.paragraphs ?? [])
        .map((p) => `<p>${escapeHtmlText(p)}</p>`)
        .join('');
      const listTag = sec.ordered ? 'ol' : 'ul';
      const itemsHtml =
        sec.items && sec.items.length > 0
          ? `<${listTag}>${sec.items.map((item) => `<li>${escapeHtmlText(item)}</li>`).join('')}</${listTag}>`
          : '';
      const afterParagraphsHtml = (sec.afterParagraphs ?? [])
        .map((p) => `<p>${escapeHtmlText(p)}</p>`)
        .join('');
      const calloutHtml = sec.callout
        ? `<aside class="privacy-callout">${
            sec.callout.label
              ? `<div class="privacy-callout-label">${escapeHtmlText(sec.callout.label)}</div>`
              : ''
          }<p>${escapeHtmlText(sec.callout.text)}</p></aside>`
        : '';
      const tableHtml = sec.table
        ? `<div class="privacy-table-wrap"><table>${
            sec.table.caption ? `<caption>${escapeHtmlText(sec.table.caption)}</caption>` : ''
          }<thead><tr>${sec.table.headers
            .map((h) => `<th scope="col">${escapeHtmlText(h)}</th>`)
            .join('')}</tr></thead><tbody>${sec.table.rows
            .map(
              (row) =>
                `<tr>${row.map((cell) => `<td>${escapeHtmlText(cell)}</td>`).join('')}</tr>`
            )
            .join('')}</tbody></table></div>`
        : '';
      const subHtml = (sec.subsections ?? [])
        .map((sub) => {
          const subTag = sub.ordered ? 'ol' : 'ul';
          const subParas = (sub.paragraphs ?? [])
            .map((p) => `<p>${escapeHtmlText(p)}</p>`)
            .join('');
          const subItems =
            sub.items && sub.items.length > 0
              ? `<${subTag}>${sub.items.map((item) => `<li>${escapeHtmlText(item)}</li>`).join('')}</${subTag}>`
              : '';
          const subAfterParas = (sub.afterParagraphs ?? [])
            .map((p) => `<p>${escapeHtmlText(p)}</p>`)
            .join('');
          return `<div class="privacy-subsection" id="${escapeHtmlText(sub.id)}"><h3>${escapeHtmlText(
            sub.title
          )}</h3>${subParas}${subItems}${subAfterParas}</div>`;
        })
        .join('');

      return `<section class="privacy-section" id="${escapeHtmlText(sec.id)}"><h2>${numHtml}<span>${escapeHtmlText(
        sec.title
      )}</span></h2>${summaryHtml}${paragraphsHtml}${itemsHtml}${afterParagraphsHtml}${tableHtml}${calloutHtml}${subHtml}</section>`;
    })
    .join('');

  return `<header class="privacy-doc-header"><p class="privacy-eyebrow">${escapeHtmlText(
    doc.eyebrow
  )}</p><h1 class="privacy-doc-title">${escapeHtmlText(
    doc.title
  )}</h1>${subtitleHtml}${metaHtml}</header><div class="privacy-doc-body">${leadHtml}${sectionsHtml}</div>`;
}
