#include <iostream>
#include <string>
#include <winsock2.h>
#include <ws2tcpip.h>

#pragma comment(lib, "ws2_32.lib")

using namespace std;

class AttendanceClient {
    SOCKET sock = INVALID_SOCKET;
    struct sockaddr_in serv_addr;

public:
    AttendanceClient(const char* ip, int port) {
        WSADATA wsaData;
        if (WSAStartup(MAKEWORD(2, 2), &wsaData) != 0) {
            cerr << "WSAStartup failed.\n";
            exit(1);
        }

        sock = socket(AF_INET, SOCK_STREAM, 0);
        if (sock == INVALID_SOCKET) {
            cerr << "Socket creation failed.\n";
            WSACleanup();
            exit(1);
        }

        serv_addr.sin_family = AF_INET;
        serv_addr.sin_port = htons(port);
        serv_addr.sin_addr.s_addr = inet_addr(ip);
    }

    void connectToServer() {
        if (connect(sock, (struct sockaddr*)&serv_addr, sizeof(serv_addr)) == SOCKET_ERROR) {
            cerr << "Connection Failed to server.\n";
            closesocket(sock);
            WSACleanup();
            return;
        }

        string student_id, student_name;
        cout << "Enter Roll No: ";
        getline(cin, student_id);
        cout << "Enter Name: ";
        getline(cin, student_name);

        if (student_id.empty() || student_name.empty()) {
            cerr << "Roll No and Name cannot be empty.\n";
            closesocket(sock);
            WSACleanup();
            return;
        }

        string msg = student_id + "," + student_name;

        int sendResult = send(sock, msg.c_str(), static_cast<int>(msg.length()), 0);

        if (sendResult == SOCKET_ERROR) {
            cerr << "Failed to send attendance data.\n";
        } else {
            cout << "Attendance marked successfully.\n";
        }

        closesocket(sock);
        WSACleanup();
    }
};

int main() {
    AttendanceClient client("192.168.182.242", 4000);
    client.connectToServer();
    return 0;
}
