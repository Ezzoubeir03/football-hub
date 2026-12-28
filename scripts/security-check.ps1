# Football Hub - security check
# Tests every protected endpoint with: no token, a normal user token, an admin token.
# It creates no data: admin requests use an empty body (expect 400) or an id that does not exist (expect 404).
# Needs: backend running on http://localhost:8080 and the test user "testuser" (password Passw0rd123).

$base = "http://localhost:8080"
$script:total = 0
$script:failures = 0

function Get-Status {
    param([string]$Method, [string]$Path, [string]$Token, [string]$Body)
    $params = @{ Uri = "$base$Path"; Method = $Method; UseBasicParsing = $true }
    if ($Token) { $params.Headers = @{ Authorization = "Bearer $Token" } }
    if ($Body)  { $params.Body = $Body; $params.ContentType = "application/json" }
    try {
        $r = Invoke-WebRequest @params
        return [int]$r.StatusCode
    } catch {
        if ($_.Exception.Response) { return [int]$_.Exception.Response.StatusCode }
        return -1
    }
}

function Check {
    param([string]$Label, [int]$Actual, [int[]]$Expected)
    $script:total++
    if ($Expected -contains $Actual) {
        Write-Host ("PASS  {0,-52} {1}" -f $Label, $Actual) -ForegroundColor Green
    } else {
        $script:failures++
        Write-Host ("FAIL  {0,-52} got {1}, expected {2}" -f $Label, $Actual, ($Expected -join " or ")) -ForegroundColor Red
    }
}

function Get-Token {
    param([string]$Username, [string]$Password)
    $body = @{ username = $Username; password = $Password } | ConvertTo-Json
    try {
        $r = Invoke-RestMethod -Uri "$base/api/auth/login" -Method Post -ContentType "application/json" -Body $body
        return $r.accessToken
    } catch { return $null }
}

# --- 0. backend running? ---
if ((Get-Status "GET" "/actuator/health" "" "") -ne 200) {
    Write-Host "The backend is not running on $base. Start it first." -ForegroundColor Red
    exit 1
}

# --- 1. get tokens ---
$userToken = Get-Token "testuser" "Passw0rd123"
if (-not $userToken) {
    Write-Host "Could not log in as testuser / Passw0rd123." -ForegroundColor Red
    exit 1
}
$secure = Read-Host "Password for admin user Ezzoubeir (typing is hidden)" -AsSecureString
$bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
$adminPassword = [Runtime.InteropServices.Marshal]::PtrToStringAuto($bstr)
$adminToken = Get-Token "Ezzoubeir" $adminPassword
$adminPassword = $null
if (-not $adminToken) {
    Write-Host "Could not log in as Ezzoubeir. Check the password." -ForegroundColor Red
    exit 1
}
Write-Host ""

# --- 2. protected endpoints: anonymous 401, user 403, admin passes the security gate ---
Write-Host "== Protected endpoints (no token / user / admin) ==" -ForegroundColor Cyan
$protected = @(
    @{ M = "POST";   P = "/api/leagues";                                  B = "{}"; A = @(400) },
    @{ M = "PUT";    P = "/api/leagues/999999";                           B = "{}"; A = @(400) },
    @{ M = "DELETE"; P = "/api/leagues/999999";                           B = "";   A = @(404) },
    @{ M = "POST";   P = "/api/teams";                                    B = "{}"; A = @(400) },
    @{ M = "PUT";    P = "/api/teams/999999";                             B = "{}"; A = @(400) },
    @{ M = "DELETE"; P = "/api/teams/999999";                             B = "";   A = @(404) },
    @{ M = "PUT";    P = "/api/leagues/1/teams/999999?season=2026/27";    B = "";   A = @(404) },
    @{ M = "DELETE"; P = "/api/leagues/1/teams/999999?season=2026/27";    B = "";   A = @(404) },
    @{ M = "POST";   P = "/api/players";                                  B = "{}"; A = @(400) },
    @{ M = "PUT";    P = "/api/players/999999";                           B = "{}"; A = @(400) },
    @{ M = "DELETE"; P = "/api/players/999999";                           B = "";   A = @(404) },
    @{ M = "POST";   P = "/api/matches";                                  B = "{}"; A = @(400) },
    @{ M = "PUT";    P = "/api/matches/999999";                           B = "{}"; A = @(400) },
    @{ M = "DELETE"; P = "/api/matches/999999";                           B = "";   A = @(404) },
    @{ M = "POST";   P = "/api/news";                                     B = "{}"; A = @(400) },
    @{ M = "PUT";    P = "/api/news/999999";                              B = "{}"; A = @(400) },
    @{ M = "DELETE"; P = "/api/news/999999";                              B = "";   A = @(404) },
    @{ M = "GET";    P = "/api/admin/news";                               B = "";   A = @(200) },
    @{ M = "GET";    P = "/api/admin/news/999999";                        B = "";   A = @(404) }
)
foreach ($t in $protected) {
    $label = "{0} {1}" -f $t.M, $t.P
    Check ("$label (no token)") (Get-Status $t.M $t.P "" $t.B) @(401)
    Check ("$label (user)")     (Get-Status $t.M $t.P $userToken $t.B) @(403)
    Check ("$label (admin)")    (Get-Status $t.M $t.P $adminToken $t.B) $t.A
}

# --- 3. public endpoints need no token ---
Write-Host ""
Write-Host "== Public endpoints (no token) ==" -ForegroundColor Cyan
$public = @(
    "/api/leagues", "/api/leagues/1", "/api/leagues/1/teams", "/api/leagues/1/standings",
    "/api/teams", "/api/teams/1", "/api/teams/1/players", "/api/teams/1/matches",
    "/api/players", "/api/players/1", "/api/matches", "/api/matches/1",
    "/api/news", "/api/news/demo-united-top-the-table", "/actuator/health"
)
foreach ($p in $public) {
    Check ("GET $p") (Get-Status "GET" $p "" "") @(200)
}
Check "GET /api/news/unpublished-draft-article (draft hidden)" (Get-Status "GET" "/api/news/unpublished-draft-article" "" "") @(404)

# --- 4. login and tokens ---
Write-Host ""
Write-Host "== Tokens ==" -ForegroundColor Cyan
Check "GET /api/auth/me (no token)"        (Get-Status "GET" "/api/auth/me" "" "") @(401)
Check "GET /api/auth/me (user token)"      (Get-Status "GET" "/api/auth/me" $userToken "") @(200)
Check "GET /api/auth/me (admin token)"     (Get-Status "GET" "/api/auth/me" $adminToken "") @(200)
Check "GET /api/auth/me (garbage token)"   (Get-Status "GET" "/api/auth/me" "abc" "") @(401)
$tampered = $userToken.Substring(0, $userToken.Length - 4) + "AAAA"
Check "GET /api/auth/me (tampered token)"  (Get-Status "GET" "/api/auth/me" $tampered "") @(401)
$badLogin = '{"username":"testuser","password":"wrong-password-1"}'
Check "POST /api/auth/login (wrong password)" (Get-Status "POST" "/api/auth/login" "" $badLogin) @(401)
$noUser = '{"username":"nobody-here","password":"wrong-password-1"}'
Check "POST /api/auth/login (unknown user)"   (Get-Status "POST" "/api/auth/login" "" $noUser) @(401)

# --- 5. default deny ---
Write-Host ""
Write-Host "== Default deny ==" -ForegroundColor Cyan
Check "POST /api/does-not-exist (no token)" (Get-Status "POST" "/api/does-not-exist" "" "{}") @(401)

# --- summary ---
Write-Host ""
if ($script:failures -eq 0) {
    Write-Host ("ALL {0} CHECKS PASSED" -f $script:total) -ForegroundColor Green
} else {
    Write-Host ("{0} of {1} CHECKS FAILED" -f $script:failures, $script:total) -ForegroundColor Red
}
