(function () {
    'use strict';

    var services = angular.module('lavagna.services');

    services.factory('Notification', function ($rootScope, $timeout) {
        var notifications = [];

        function clearNotifications() {
            notifications.length = 0;
        }

        function removeNotification(notification) {
            var index = notifications.indexOf(notification);

            if (index !== -1) {
                notifications.splice(index, 1);
            }
        }

        $rootScope.$on('$stateChangeSuccess', function () {
            clearNotifications();
        });

        return {
            addNotification: function (_type, _data, _dismissable, _undo, _undoFn) {
                clearNotifications();
                notifications.push({event: _data, type: _type, dismissable: _dismissable, undo: _undo, undoFn: _undoFn, acknowledge: function () {
                    removeNotification(this);
                }
                });
            },
            addAutoAckNotification: function (_type, _data, _undo) {
                clearNotifications();
                var notification = {event: _data, type: _type, undo: _undo, acknowledge: function () {
                    removeNotification(this);
                }
                };

                notifications.push(notification);
                $timeout(function () {
                    removeNotification(notification);
                }, 5000);
            },
            acknowledgeNotification: function (notification) {
                removeNotification(notification);
            },
            getNotifications: function () {
                return notifications;
            }
        };
    });
}());
